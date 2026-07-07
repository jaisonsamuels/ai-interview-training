import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
      index: true,
    },
    category: { type: String, required: true },
    difficulty: { type: String, required: true },
    question: { type: String, required: true },
    userAnswer: { type: String, required: true },
    aiFeedback: {
      correctAnswer: String,
      strengths: [String],
      weaknesses: [String],
      suggestions: [String],
    },
    score: { type: Number, required: true, min: 0, max: 10 },
  },
  { timestamps: true }
);

const Result = mongoose.model("Result", resultSchema);
export default Result;
