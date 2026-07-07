import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircleQuestion, Send, Loader2 } from "lucide-react";
import { askDoubt } from "../../services/interviewService";

/**
 * A small collapsible Q&A panel scoped to the current question. Doubts
 * already saved on the question (from a previous visit/reload) are shown
 * immediately; new ones are appended as the user asks them.
 */
const DoubtChat = ({ interviewId, questionId, initialDoubts = [] }) => {
  const [doubts, setDoubts] = useState(initialDoubts);
  const [input, setInput] = useState("");
  const [asking, setAsking] = useState(false);
  const [open, setOpen] = useState(initialDoubts.length > 0);
  const [error, setError] = useState("");

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!input.trim() || asking) return;

    const question = input.trim();
    setInput("");
    setAsking(true);
    setError("");

    try {
      const { answer } = await askDoubt(interviewId, questionId, question);
      setDoubts((prev) => [...prev, { question, answer }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setAsking(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-sm font-medium text-text/80"
      >
        <span className="flex items-center gap-2">
          <MessageCircleQuestion size={16} className="text-secondary" />
          Have a doubt about this question? Ask the AI
        </span>
        <span className="text-xs text-text/40">{open ? "Hide" : "Ask"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3">
              {doubts.length > 0 && (
                <div className="max-h-56 space-y-3 overflow-y-auto pr-1">
                  {doubts.map((d, i) => (
                    <div key={i} className="space-y-1.5">
                      <p className="rounded-lg bg-background px-3 py-2 text-xs text-text/70">
                        <span className="font-medium text-text/50">You: </span>
                        {d.question}
                      </p>
                      <p className="rounded-lg bg-secondary/10 px-3 py-2 text-xs text-text/80">
                        <span className="font-medium text-secondary">AI: </span>
                        {d.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {error && <p className="text-xs text-error">{error}</p>}

              <form onSubmit={handleAsk} className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g. What does this option actually mean?"
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs placeholder:text-text/30 focus:outline-none focus:border-secondary"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || asking}
                  className="flex items-center gap-1 rounded-lg bg-secondary px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  {asking ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DoubtChat;
