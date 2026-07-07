import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import VoiceButton from "../common/VoiceButton";
import useSpeech from "../../hooks/useSpeech";

const OPTION_LABELS = ["A", "B", "C", "D"];

/**
 * Renders the AI-generated multiple-choice options plus a 5th "Other" option
 * that reveals a free-text field (with voice input) for a custom answer.
 * `value` (the final answer sent to the backend) is always kept in sync
 * with whichever option — fixed or custom — is currently selected.
 */
const AnswerEditor = ({ options = [], value, onChange, onSubmit, submitting }) => {
  const [selected, setSelected] = useState(null); // 0-3 for a fixed option, "other" for custom
  const [customText, setCustomText] = useState("");
  const { isListening, transcript, isSupported, startListening, stopListening } = useSpeech();

  // Feed voice transcript into the custom answer field as the user speaks.
  useEffect(() => {
    if (transcript) {
      setCustomText(transcript);
      onChange(transcript, null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript]);

  const selectFixedOption = (index) => {
    setSelected(index);
    onChange(options[index], index);
  };

  const selectOther = () => {
    setSelected("other");
    onChange(customText, null);
  };

  const handleCustomTextChange = (text) => {
    setCustomText(text);
    onChange(text, null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value?.trim() || submitting) return;
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-border bg-card p-4">
      {options.slice(0, 4).map((option, index) => (
        <motion.button
          key={index}
          type="button"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => selectFixedOption(index)}
          className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
            selected === index
              ? "border-primary bg-primary/10 text-text"
              : "border-border text-text/80 hover:border-primary/40"
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
              selected === index ? "bg-primary text-white" : "border border-border bg-background text-text/50"
            }`}
          >
            {OPTION_LABELS[index]}
          </span>
          {option}
        </motion.button>
      ))}

      <motion.button
        type="button"
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.99 }}
        onClick={selectOther}
        className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
          selected === "other"
            ? "border-secondary bg-secondary/10 text-text"
            : "border-border text-text/80 hover:border-secondary/40"
        }`}
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
            selected === "other" ? "bg-secondary text-white" : "border border-border bg-background text-text/50"
          }`}
        >
          E
        </span>
        Other — write your own answer
      </motion.button>

      {selected === "other" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex items-end gap-2 pt-1"
        >
          <textarea
            value={customText}
            onChange={(e) => handleCustomTextChange(e.target.value)}
            placeholder="Type your own answer, or use the mic..."
            rows={3}
            className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm placeholder:text-text/30 focus:outline-none focus:border-secondary"
          />
          <VoiceButton
            isListening={isListening}
            isSupported={isSupported}
            onStart={startListening}
            onStop={stopListening}
          />
        </motion.div>
      )}

      <button
        type="submit"
        disabled={!value?.trim() || submitting}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
      >
        {submitting ? "Evaluating..." : "Submit Answer"}
        <Send size={14} />
      </button>
    </form>
  );
};

export default AnswerEditor;
