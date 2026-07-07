import express from "express";
import {
  getCategories,
  startInterview,
  generateMoreQuestions,
  explainQuestion,
  submitAnswer,
  nextQuestion,
  getResults,
  getHistory,
  getLeaderboard,
  getInterviewById,
  askDoubt,
} from "../controllers/interviewController.js";
import { protect, requireProfile } from "../middleware/authMiddleware.js";

const router = express.Router();

// All interview routes require a valid Firebase token AND a registered profile.
router.use(protect, requireProfile);

router.get("/categories", getCategories);
router.post("/start", startInterview);
router.post("/generateQuestions", generateMoreQuestions);
router.post("/explain", explainQuestion);
router.post("/askDoubt", askDoubt);
router.post("/submitAnswer", submitAnswer);
router.post("/nextQuestion", nextQuestion);
router.get("/results/:interviewId", getResults);
router.get("/history", getHistory);
router.get("/leaderboard", getLeaderboard);
// Generic :interviewId param route must stay last so it doesn't swallow
// the literal routes above (categories, history, leaderboard, etc.).
router.get("/:interviewId", getInterviewById);

export default router;
