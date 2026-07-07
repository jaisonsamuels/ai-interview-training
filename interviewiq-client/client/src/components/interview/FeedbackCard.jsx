import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Lightbulb, ArrowRight } from "lucide-react";
import ScoreCounter from "../common/ScoreCounter";

const FeedbackCard = ({ evaluation, onNext, isLast }) => {
  const { score, correctAnswer, strengths, weaknesses, suggestions } = evaluation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-card p-6"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h3 className="font-heading font-medium">AI Feedback</h3>
        <ScoreCounter value={score} />
      </div>

      <div className="mt-4 rounded-lg bg-background/50 p-4">
        <p className="mb-1 text-xs font-medium text-text/40">Model answer</p>
        <p className="text-sm text-text/70">{correctAnswer}</p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-success">
            <CheckCircle2 size={13} /> Strengths
          </p>
          <ul className="space-y-1 text-sm text-text/70">
            {strengths.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-error">
            <XCircle size={13} /> Weaknesses
          </p>
          <ul className="space-y-1 text-sm text-text/70">
            {weaknesses.map((w, i) => (
              <li key={i}>• {w}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-secondary">
          <Lightbulb size={13} /> Suggestions
        </p>
        <ul className="space-y-1 text-sm text-text/70">
          {suggestions.map((s, i) => (
            <li key={i}>• {s}</li>
          ))}
        </ul>
      </div>

      <button
        onClick={onNext}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
      >
        {isLast ? "View Final Report" : "Next Question"} <ArrowRight size={15} />
      </button>
    </motion.div>
  );
};

export default FeedbackCard;
