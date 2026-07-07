import mongoose from "mongoose";

const doubtSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    askedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

// A single question inside an interview session, including the AI's
// generated explanation and the eventual evaluation once answered.
const questionSchema = new mongoose.Schema(
  {
    questionText: { type: String, required: true },
    // 4 AI-generated multiple-choice options. The client also offers a 5th
    // "Other — write your own answer" option that isn't stored here since
    // it maps directly to userAnswer as free text.
    options: [{ type: String }],
    explanation: { type: String, default: "" },
    userAnswer: { type: String, default: "" },
    correctAnswer: { type: String, default: "" },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestions: [{ type: String }],
    score: { type: Number, default: null, min: 0, max: 10 },
    answered: { type: Boolean, default: false },
    // Follow-up doubts the user asked the AI about this specific question.
    doubts: [doubtSchema],
  },
  { _id: true }
);

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      required: true,
    },
    questions: [questionSchema],
    // The AI's known-correct option per question, stored separately from
    // `questions` and excluded from queries by default (`select: false`) so
    // it's never accidentally sent to the client before an answer is graded.
    // submitAnswer explicitly re-selects this field to grade deterministically
    // instead of asking the AI to re-judge the answer from scratch each time.
    correctAnswers: {
      type: [
        new mongoose.Schema(
          {
            questionId: mongoose.Schema.Types.ObjectId,
            correctOptionIndex: Number,
            correctAnswer: String,
          },
          { _id: false }
        ),
      ],
      select: false,
      default: [],
    },
    currentQuestionIndex: { type: Number, default: 0 },
    totalScore: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["in-progress", "completed"],
      default: "in-progress",
    },
    weakTopics: [{ type: String }],
  },
  { timestamps: true }
);

const Interview = mongoose.model("Interview", interviewSchema);
export default Interview;
