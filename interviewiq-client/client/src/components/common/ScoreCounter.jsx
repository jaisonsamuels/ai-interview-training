import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { scoreColor } from "../../utils/xp";

/**
 * Animates a number counting up from 0 to `value` (e.g. a score out of 10).
 */
const ScoreCounter = ({ value = 0, max = 10, size = "text-4xl" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 800;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(progress * value * 10) / 10);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`font-heading font-semibold ${size} ${scoreColor(value)}`}
    >
      {count}
      <span className="text-text/40 text-lg">/{max}</span>
    </motion.span>
  );
};

export default ScoreCounter;
