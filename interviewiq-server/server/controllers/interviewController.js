import mongoose from "mongoose";
import Interview from "../models/Interview.js";
import Result from "../models/Result.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";
import {
  generateQuestions,
  explainConcept,
  evaluateAnswer,
  gradeSelectedOption,
  recommendTopics,
  answerDoubt as answerDoubtService,
} from "../services/geminiService.js";

// Static category list served to the client for the CategorySelection page.
const CATEGORIES = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MongoDB",
  "SQL", "Java", "Python", "C++", "Data Structures & Algorithms", "REST API",
  "Authentication", "System Design", "HR Interview", "Communication Skills",
  "Aptitude",
];

/**
 * @route   GET /api/interview/categories
 * @access  Private
 */
export const getCategories = asyncHandler(async (req, res) => {
  sendSuccess(res, 200, "Categories fetched", CATEGORIES);
});

/**
 * @route   POST /api/interview/start
 * @desc    Creates a new interview session and generates its questions via Gemini.
 * @body    { category, difficulty, questionCount? }
 * @access  Private
 */
export const startInterview = asyncHandler(async (req, res) => {
  const { category, difficulty, questionCount = 5 } = req.body;

  if (!category || !difficulty) {
    res.status(400);
    throw new Error("category and difficulty are required.");
  }

  const generated = await generateQuestions(category, difficulty, questionCount);

  if (!generated.length) {
    res.status(502);
    throw new Error("AI failed to generate questions. Please try again.");
  }

  // Assign IDs up front so we can build a matching hidden correctAnswers
  // array that references the exact same question documents.
  const questions = generated.map((q) => ({
    _id: new mongoose.Types.ObjectId(),
    questionText: q.questionText,
    options: q.options || [],
  }));

  const correctAnswers = generated.map((q, i) => ({
    questionId: questions[i]._id,
    correctOptionIndex: q.correctOptionIndex,
    correctAnswer: q.correctAnswer || "",
  }));

  const interview = await Interview.create({
    userId: req.user._id,
    category,
    difficulty,
    questions,
    correctAnswers,
  });

  sendSuccess(res, 201, "Interview started", interview);
});

/**
 * @route   POST /api/interview/generateQuestions
 * @desc    Regenerates/appends AI questions for an existing interview
 *          (e.g. for adaptive follow-up questions on weak topics).
 * @body    { interviewId, count? }
 * @access  Private
 */
export const generateMoreQuestions = asyncHandler(async (req, res) => {
  const { interviewId, count = 3 } = req.body;

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id }).select(
    "+correctAnswers"
  );
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const generated = await generateQuestions(interview.category, interview.difficulty, count);

  const newQuestions = generated.map((q) => ({
    _id: new mongoose.Types.ObjectId(),
    questionText: q.questionText,
    options: q.options || [],
  }));

  interview.questions.push(...newQuestions);
  interview.correctAnswers.push(
    ...generated.map((q, i) => ({
      questionId: newQuestions[i]._id,
      correctOptionIndex: q.correctOptionIndex,
      correctAnswer: q.correctAnswer || "",
    }))
  );
  await interview.save();

  sendSuccess(res, 200, "Questions generated", interview);
});

/**
 * @route   POST /api/interview/askDoubt
 * @desc    Lets the user ask the AI a follow-up question/doubt about the
 *          question they're currently looking at. Doesn't reveal the
 *          correct option and is stored per-question for later reference.
 * @body    { interviewId, questionId, doubt }
 * @access  Private
 */
export const askDoubt = asyncHandler(async (req, res) => {
  const { interviewId, questionId, doubt } = req.body;

  if (!doubt || !doubt.trim()) {
    res.status(400);
    throw new Error("Doubt cannot be empty.");
  }

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id });
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const question = interview.questions.id(questionId);
  if (!question) {
    res.status(404);
    throw new Error("Question not found in this interview.");
  }

  const answer = await answerDoubtService(
    question.questionText,
    interview.category,
    interview.difficulty,
    doubt,
    question.options
  );

  question.doubts.push({ question: doubt, answer });
  await interview.save();

  sendSuccess(res, 200, "Doubt answered", { question: doubt, answer, doubts: question.doubts });
});

/**
 * @route   POST /api/interview/explain
 * @desc    Gets the AI's explanation for the currently selected question,
 *          then the client re-presents the same question to the user.
 * @body    { interviewId, questionId }
 * @access  Private
 */
export const explainQuestion = asyncHandler(async (req, res) => {
  const { interviewId, questionId } = req.body;

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id });
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const question = interview.questions.id(questionId);
  if (!question) {
    res.status(404);
    throw new Error("Question not found in this interview.");
  }

  const explanation = await explainConcept(question.questionText, interview.category, interview.difficulty);
  question.explanation = explanation;
  await interview.save();

  sendSuccess(res, 200, "Explanation generated", { explanation, question });
});

/**
 * @route   POST /api/interview/submitAnswer
 * @desc    Submits the user's answer and grades it. Fixed multiple-choice
 *          selections (selectedIndex 0-3) are graded deterministically by
 *          comparing against the AI's known correct option — this avoids
 *          asking the AI to re-judge the same choice independently, which
 *          could otherwise mark it right or wrong inconsistently. Free-text
 *          "Other" answers (selectedIndex omitted/null) are still graded by
 *          the AI, but grounded against the known correct answer.
 * @body    { interviewId, questionId, answer, selectedIndex? }
 * @access  Private
 */
export const submitAnswer = asyncHandler(async (req, res) => {
  const { interviewId, questionId, answer, selectedIndex } = req.body;

  if (!answer || !answer.trim()) {
    res.status(400);
    throw new Error("Answer cannot be empty.");
  }

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id }).select(
    "+correctAnswers"
  );
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const question = interview.questions.id(questionId);
  if (!question) {
    res.status(404);
    throw new Error("Question not found in this interview.");
  }

  const correctEntry = interview.correctAnswers.find(
    (c) => String(c.questionId) === String(questionId)
  );

  const isFixedOptionAnswer =
    typeof selectedIndex === "number" && selectedIndex >= 0 && selectedIndex <= 3;

  let evaluation;

  if (isFixedOptionAnswer && correctEntry) {
    // Deterministic path: we already know the correct option, so just compare.
    const isCorrect = selectedIndex === correctEntry.correctOptionIndex;
    const correctOptionText =
      question.options[correctEntry.correctOptionIndex] || correctEntry.correctAnswer;

    const feedback = await gradeSelectedOption(
      question.questionText,
      answer,
      isCorrect,
      correctOptionText,
      correctEntry.correctAnswer,
      interview.category,
      interview.difficulty
    );

    evaluation = {
      score: isCorrect ? 10 : 0,
      correctAnswer: correctEntry.correctAnswer
        ? `${correctOptionText} — ${correctEntry.correctAnswer}`
        : correctOptionText,
      strengths: feedback.strengths,
      weaknesses: feedback.weaknesses,
      suggestions: feedback.suggestions,
    };
  } else {
    // Free-text "Other" answer — grade with the AI, grounded against the
    // known correct answer when we have one for this question.
    const correctOptionText = correctEntry ? question.options[correctEntry.correctOptionIndex] : "";
    const correctExplanation = correctEntry ? correctEntry.correctAnswer : "";

    evaluation = await evaluateAnswer(
      question.questionText,
      answer,
      interview.category,
      interview.difficulty,
      correctOptionText,
      correctExplanation
    );
  }

  // Update the embedded question record.
  question.userAnswer = answer;
  question.correctAnswer = evaluation.correctAnswer;
  question.strengths = evaluation.strengths;
  question.weaknesses = evaluation.weaknesses;
  question.suggestions = evaluation.suggestions;
  question.score = evaluation.score;
  question.answered = true;

  // Track weak topics for adaptive follow-up questions.
  if (evaluation.score < 6) {
    interview.weakTopics.push(interview.category);
  }

  // Recompute interview-level aggregates.
  const answeredQuestions = interview.questions.filter((q) => q.answered);
  interview.totalScore = answeredQuestions.reduce((sum, q) => sum + q.score, 0);
  interview.averageScore = answeredQuestions.length
    ? Number((interview.totalScore / answeredQuestions.length).toFixed(1))
    : 0;

  await interview.save();

  // Persist a standalone Result record for history/analytics.
  await Result.create({
    userId: req.user._id,
    interviewId: interview._id,
    category: interview.category,
    difficulty: interview.difficulty,
    question: question.questionText,
    userAnswer: answer,
    aiFeedback: {
      correctAnswer: evaluation.correctAnswer,
      strengths: evaluation.strengths,
      weaknesses: evaluation.weaknesses,
      suggestions: evaluation.suggestions,
    },
    score: evaluation.score,
  });

  // Award XP (simple formula: score * 10) and update level/streak stats.
  const user = await User.findById(req.user._id);
  user.xp += evaluation.score * 10;
  user.level = Math.floor(user.xp / 500) + 1; // every 500 XP = next level
  await user.save();

  sendSuccess(res, 200, "Answer evaluated", { question, evaluation, xp: user.xp, level: user.level });
});

/**
 * @route   POST /api/interview/nextQuestion
 * @desc    Advances the interview to the next question, or marks it
 *          completed if all questions have been answered.
 * @body    { interviewId }
 * @access  Private
 */
export const nextQuestion = asyncHandler(async (req, res) => {
  const { interviewId } = req.body;

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id });
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const nextIndex = interview.currentQuestionIndex + 1;

  if (nextIndex >= interview.questions.length) {
    interview.status = "completed";
    await interview.save();

    // Update the user's overall stats now that the interview is done.
    const user = await User.findById(req.user._id);
    const allInterviews = await Interview.find({ userId: user._id, status: "completed" });
    user.totalInterviews = allInterviews.length;
    user.averageScore = allInterviews.length
      ? Number(
          (allInterviews.reduce((sum, iv) => sum + iv.averageScore, 0) / allInterviews.length).toFixed(1)
        )
      : 0;
    await user.save();

    return sendSuccess(res, 200, "Interview completed", { interview, isComplete: true });
  }

  interview.currentQuestionIndex = nextIndex;
  await interview.save();

  sendSuccess(res, 200, "Advanced to next question", {
    interview,
    currentQuestion: interview.questions[nextIndex],
    isComplete: false,
  });
});

/**
 * @route   GET /api/interview/:interviewId
 * @desc    Fetches a single interview session (used to resume/render the
 *          Interview Room when a user navigates there directly).
 * @access  Private
 */
export const getInterviewById = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id });
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  sendSuccess(res, 200, "Interview fetched", interview);
});

/**
 * @route   GET /api/interview/results/:interviewId
 * @desc    Returns the final report for a completed interview, including
 *          AI-personalized topic recommendations.
 * @access  Private
 */
export const getResults = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;

  const interview = await Interview.findOne({ _id: interviewId, userId: req.user._id });
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found.");
  }

  const recommendations = await recommendTopics(interview.weakTopics, interview.category);

  sendSuccess(res, 200, "Results fetched", { interview, recommendations });
});

/**
 * @route   GET /api/interview/history
 * @desc    Returns all of the current user's past interview sessions.
 * @access  Private
 */
export const getHistory = asyncHandler(async (req, res) => {
  const interviews = await Interview.find({ userId: req.user._id }).sort({ createdAt: -1 });
  sendSuccess(res, 200, "History fetched", interviews);
});

/**
 * @route   GET /api/interview/leaderboard
 * @desc    Returns the top users by XP for the dashboard leaderboard widget.
 * @access  Private
 */
export const getLeaderboard = asyncHandler(async (req, res) => {
  const topUsers = await User.find({}).sort({ xp: -1 }).limit(10).select("name photo xp level");
  sendSuccess(res, 200, "Leaderboard fetched", topUsers);
});
