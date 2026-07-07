import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Lightbulb } from "lucide-react";
import AIAvatar from "./AIAvatar";
import TypingText from "../common/TypingText";

const QuestionCard = ({
  questionText,
  explanation,
  aiState,
  onExplain,
  onSpeak,
  explaining,
  index,
  total,
}) => (
  <div className="rounded-2xl border border-border bg-card p-6">
    <div className="flex items-start gap-4">
      <AIAvatar state={aiState} />
      <div className="flex-1">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium text-text/40">
            Question {index + 1} of {total}
          </span>
          <button
            onClick={onSpeak}
            className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs text-text/60 hover:border-secondary hover:text-secondary transition-colors"
            title="Read question aloud"
          >
            <Volume2 size={13} /> Listen
          </button>
        </div>

        <TypingText text={questionText} className="text-lg font-medium leading-relaxed" speed={12} />

        <AnimatePresence>
          {explanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 overflow-hidden rounded-lg border border-secondary/30 bg-secondary/5 p-4"
            >
              <p className="mb-1 flex items-center gap-1.5 text-xs font-medium text-secondary">
                <Lightbulb size={13} /> Concept explanation
              </p>
              <p className="text-sm text-text/70 leading-relaxed">{explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {!explanation && (
          <button
            onClick={onExplain}
            disabled={explaining}
            className="mt-4 flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text/70 hover:border-secondary hover:text-secondary transition-colors disabled:opacity-50"
          >
            <Lightbulb size={13} />
            {explaining ? "Thinking..." : "I need this explained first"}
          </button>
        )}
      </div>
    </div>
  </div>
);

export default QuestionCard;
