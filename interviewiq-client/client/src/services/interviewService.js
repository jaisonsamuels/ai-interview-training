import api from "./api";

export const getCategories = () =>
  api.get("/interview/categories").then((res) => res.data.data);

export const startInterview = (category, difficulty, questionCount) =>
  api
    .post("/interview/start", { category, difficulty, questionCount })
    .then((res) => res.data.data);

export const getInterviewById = (interviewId) =>
  api.get(`/interview/${interviewId}`).then((res) => res.data.data);

export const generateMoreQuestions = (interviewId, count) =>
  api
    .post("/interview/generateQuestions", { interviewId, count })
    .then((res) => res.data.data);

export const explainQuestion = (interviewId, questionId) =>
  api
    .post("/interview/explain", { interviewId, questionId })
    .then((res) => res.data.data);

export const askDoubt = (interviewId, questionId, doubt) =>
  api
    .post("/interview/askDoubt", { interviewId, questionId, doubt })
    .then((res) => res.data.data);

export const submitAnswer = (interviewId, questionId, answer, selectedIndex = null) =>
  api
    .post("/interview/submitAnswer", { interviewId, questionId, answer, selectedIndex })
    .then((res) => res.data.data);

export const nextQuestion = (interviewId) =>
  api.post("/interview/nextQuestion", { interviewId }).then((res) => res.data.data);

export const getResults = (interviewId) =>
  api.get(`/interview/results/${interviewId}`).then((res) => res.data.data);

export const getHistory = () => api.get("/interview/history").then((res) => res.data.data);

export const getLeaderboard = () =>
  api.get("/interview/leaderboard").then((res) => res.data.data);
