import { GoogleGenAI } from "@google/genai";

// The client automatically picks up GEMINI_API_KEY / GOOGLE_API_KEY from the
// environment, but we pass it explicitly for clarity.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";

/**
 * Calls Gemini with a prompt that strictly requests JSON-only output,
 * then safely parses the response. Gemini sometimes wraps JSON in
 * markdown code fences, so we strip those before parsing.
 */
const generateJSON = async (prompt) => {
  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: { responseMimeType: "application/json" },
  });

  const cleaned = response.text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error("Failed to parse AI response as JSON: " + err.message);
  }
};

/**
 * Generates a set of structured interview questions for a given category
 * and difficulty level, each with 4 multiple-choice options AND the known
 * correct option — determined once, up front, so later grading is a direct
 * comparison instead of asking the AI to re-judge the answer from scratch
 * (which could inconsistently mark the same correct choice right or wrong
 * on different calls).
 */
export const generateQuestions = async (category, difficulty, count = 5) => {
  const prompt = `
You are an expert technical and HR interviewer. Generate ${count} multiple-choice
interview questions for the category "${category}" at "${difficulty}" difficulty level.

For each question, provide exactly 4 answer options where exactly ONE is the
correct/best answer and the other 3 are plausible but incorrect or weaker
distractors. Do not include letters (A/B/C/D) in the option text itself.

Return ONLY valid JSON in this exact shape, with no extra commentary:
{
  "questions": [
    {
      "questionText": "string",
      "options": ["string", "string", "string", "string"],
      "correctOptionIndex": 0,
      "correctAnswer": "string - a concise explanation of why that option is correct"
    }
  ]
}

"correctOptionIndex" must be the 0-based index into "options" of the correct choice.
`;

  const data = await generateJSON(prompt);
  return data.questions || [];
};

/**
 * Asks Gemini to explain the concept behind a question in a clear,
 * beginner-friendly way with a short example, before re-asking the
 * question so the user can attempt it with better understanding.
 */
export const explainConcept = async (questionText, category, difficulty) => {
  const prompt = `
You are a friendly, expert interview coach. A candidate preparing for a
"${category}" interview at "${difficulty}" level is about to answer this
question:

"${questionText}"

Explain the underlying concept clearly, with a short concrete example,
in 4-6 sentences, in a way that helps them then answer the question
themselves. Do not give away the exact ideal answer to the question.

Return ONLY valid JSON in this exact shape:
{
  "explanation": "string"
}
`;

  const data = await generateJSON(prompt);
  return data.explanation || "";
};

/**
 * Evaluates a user's free-text answer (used for the "Other — write your own
 * answer" option) against the question and, when available, the AI's
 * already-determined correct option — so grading is grounded and consistent
 * rather than an independent, potentially inconsistent re-judgment.
 */
export const evaluateAnswer = async (
  questionText,
  userAnswer,
  category,
  difficulty,
  correctOptionText = "",
  correctExplanation = ""
) => {
  const prompt = `
You are an expert technical and HR interviewer grading a candidate's answer.

Category: ${category}
Difficulty: ${difficulty}
Question: "${questionText}"
Candidate's answer: "${userAnswer}"
${correctOptionText ? `Known correct answer: "${correctOptionText}" (${correctExplanation})` : ""}

${
  correctOptionText
    ? "Grade the candidate's answer against the known correct answer above."
    : "Evaluate the answer on its own merits."
}
Return ONLY valid JSON in this exact shape:
{
  "score": number (0-10, integer),
  "correctAnswer": "string - a concise ideal answer",
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "suggestions": ["string", "string"]
}
`;

  const data = await generateJSON(prompt);
  return {
    score: typeof data.score === "number" ? data.score : 0,
    correctAnswer: data.correctAnswer || correctOptionText || "",
    strengths: data.strengths || [],
    weaknesses: data.weaknesses || [],
    suggestions: data.suggestions || [],
  };
};

/**
 * Grades a fixed multiple-choice selection. The score itself is decided
 * deterministically by the caller (comparing selectedIndex to the known
 * correctOptionIndex) — this function only asks the AI to write the
 * narrative feedback (strengths/weaknesses/suggestions) around that
 * already-known verdict, so the text and the score can never disagree.
 */
export const gradeSelectedOption = async (
  questionText,
  selectedOptionText,
  isCorrect,
  correctOptionText,
  correctExplanation,
  category,
  difficulty
) => {
  const prompt = `
You are an expert technical and HR interviewer giving feedback on a
multiple-choice answer.

Category: ${category}
Difficulty: ${difficulty}
Question: "${questionText}"
Candidate selected: "${selectedOptionText}"
This selection is ${isCorrect ? "CORRECT" : "INCORRECT"}.
The correct option is: "${correctOptionText}"
Why it's correct: "${correctExplanation}"

Write brief, honest, encouraging feedback about this specific choice. If it
was incorrect, explain why the correct option is better without being
discouraging.

Return ONLY valid JSON in this exact shape:
{
  "strengths": ["string"],
  "weaknesses": ["string"],
  "suggestions": ["string"]
}
`;

  const data = await generateJSON(prompt);
  return {
    strengths: data.strengths || [],
    weaknesses: data.weaknesses || [],
    suggestions: data.suggestions || [],
  };
};

/**
 * Answers a candidate's follow-up doubt/question about the current
 * interview question — without revealing which multiple-choice option is
 * correct, so it stays useful without giving the answer away.
 */
export const answerDoubt = async (questionText, category, difficulty, doubt, options = []) => {
  const prompt = `
You are a friendly, expert interview coach helping a candidate preparing for a
"${category}" interview at "${difficulty}" level. They're looking at this question:

"${questionText}"
${options.length ? `Answer options shown to them: ${options.join(" | ")}` : ""}

The candidate has this doubt/question about it: "${doubt}"

Answer their doubt clearly and helpfully in 2-4 sentences. You may clarify
terminology, concepts, or what the question is really asking. Do NOT reveal
or hint at which option is correct, and do not evaluate or grade anything —
just help them understand.

Return ONLY valid JSON in this exact shape:
{
  "answer": "string"
}
`;

  const data = await generateJSON(prompt);
  return data.answer || "";
};

/**
 * Given weak topics from past interviews, asks Gemini for a short list of
 * personalized topics/resources the user should review next.
 */
export const recommendTopics = async (weakTopics = [], category) => {
  if (!weakTopics.length) return [];

  const prompt = `
A candidate practicing "${category}" interviews has struggled with these
topics: ${weakTopics.join(", ")}.

Recommend up to 5 specific sub-topics they should review next, ordered by
priority. Return ONLY valid JSON in this exact shape:
{
  "recommendations": ["string"]
}
`;

  const data = await generateJSON(prompt);
  return data.recommendations || [];
};
