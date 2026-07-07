import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SkipForward } from "lucide-react";
import {
  getInterviewById,
  explainQuestion,
  submitAnswer as submitAnswerApi,
  nextQuestion as nextQuestionApi,
} from "../services/interviewService";
import QuestionCard from "../components/interview/QuestionCard";
import AnswerEditor from "../components/interview/AnswerEditor";
import FeedbackCard from "../components/interview/FeedbackCard";
import DoubtChat from "../components/interview/DoubtChat";
import ProgressBar from "../components/common/ProgressBar";
import Timer from "../components/common/Timer";
import Loader from "../components/common/Loader";
import useSpeech from "../hooks/useSpeech";

const InterviewRoom = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const { speak } = useSpeech();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [answer, setAnswer] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [explanation, setExplanation] = useState("");
  const [explaining, setExplaining] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [aiState, setAiState] = useState("idle");

  // Load (or reload) the interview session.
  const loadInterview = async () => {
    try {
      const data = await getInterviewById(interviewId);
      if (data.status === "completed") {
        navigate(`/result/${interviewId}`);
        return;
      }
      setInterview(data);
      const current = data.questions[data.currentQuestionIndex];
      setExplanation(current?.explanation || "");
      setAnswer("");
      setSelectedIndex(null);
      setEvaluation(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interviewId]);

  if (loading) return <Loader fullScreen label="Loading interview..." />;
  if (error) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <p className="text-error">{error}</p>
      </div>
    );
  }
  if (!interview) return null;

  const currentQuestion = interview.questions[interview.currentQuestionIndex];
  const isLast = interview.currentQuestionIndex === interview.questions.length - 1;

  const handleExplain = async () => {
    setExplaining(true);
    setAiState("thinking");
    try {
      const { explanation: text } = await explainQuestion(interview._id, currentQuestion._id);
      setExplanation(text);
    } catch (err) {
      setError(err.message);
    } finally {
      setExplaining(false);
      setAiState("idle");
    }
  };

  const handleAnswerChange = (text, index) => {
    setAnswer(text);
    setSelectedIndex(index);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setAiState("thinking");
    try {
      const { evaluation: result } = await submitAnswerApi(
        interview._id,
        currentQuestion._id,
        answer,
        selectedIndex
      );
      setEvaluation(result);
      setAiState("speaking");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = async () => {
    try {
      const { isComplete } = await nextQuestionApi(interview._id);
      if (isComplete) {
        navigate(`/result/${interview._id}`);
      } else {
        await loadInterview();
        setAiState("idle");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSkip = async () => {
    // Skipping just advances without submitting an answer/score.
    await handleNext();
  };

  const progressPercent = Math.round(
    (interview.currentQuestionIndex / interview.questions.length) * 100
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold">
            {interview.category} · {interview.difficulty}
          </h1>
          <div className="mt-2 w-48">
            <ProgressBar percent={progressPercent} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Timer seconds={180} resetKey={currentQuestion._id} onExpire={() => !evaluation && handleSubmit()} />
          {!evaluation && (
            <button
              onClick={handleSkip}
              className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text/60 hover:border-warning hover:text-warning transition-colors"
            >
              <SkipForward size={13} /> Skip
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-error/40 bg-error/10 px-3 py-2 text-sm text-error">
          {error}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion._id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          className="space-y-5"
        >
          <QuestionCard
            questionText={currentQuestion.questionText}
            explanation={explanation}
            aiState={aiState}
            onExplain={handleExplain}
            onSpeak={() => speak(currentQuestion.questionText)}
            explaining={explaining}
            index={interview.currentQuestionIndex}
            total={interview.questions.length}
          />

          <DoubtChat
            interviewId={interview._id}
            questionId={currentQuestion._id}
            initialDoubts={currentQuestion.doubts}
          />

          {!evaluation ? (
            <AnswerEditor
              options={currentQuestion.options}
              value={answer}
              onChange={handleAnswerChange}
              onSubmit={handleSubmit}
              submitting={submitting}
            />
          ) : (
            <FeedbackCard evaluation={evaluation} onNext={handleNext} isLast={isLast} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default InterviewRoom;
