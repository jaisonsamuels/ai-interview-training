import { motion } from "framer-motion";
import { Bot } from "lucide-react";

/**
 * @param {"idle"|"thinking"|"speaking"} state
 */
const AIAvatar = ({ state = "idle", size = 56 }) => {
  const ringColor =
    state === "thinking" ? "border-warning" : state === "speaking" ? "border-secondary" : "border-primary";

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {state !== "idle" && (
        <motion.span
          className={`absolute inset-0 rounded-full border-2 ${ringColor}`}
          animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        />
      )}
      <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
        <Bot size={size * 0.5} />
      </div>
    </div>
  );
};

export default AIAvatar;
