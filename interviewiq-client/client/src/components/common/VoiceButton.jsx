import { Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

const VoiceButton = ({ isListening, isSupported, onStart, onStop }) => {
  if (!isSupported) return null;

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={isListening ? onStop : onStart}
      className={`flex items-center justify-center rounded-full h-11 w-11 border transition-colors ${
        isListening
          ? "bg-error/20 border-error text-error"
          : "bg-card border-border text-secondary hover:border-secondary"
      }`}
      title={isListening ? "Stop recording" : "Answer with voice"}
    >
      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
      {isListening && (
        <motion.span
          className="absolute h-11 w-11 rounded-full border-2 border-error"
          animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      )}
    </motion.button>
  );
};

export default VoiceButton;
