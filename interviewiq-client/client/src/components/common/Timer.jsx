import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";

/**
 * Counts down from `seconds` and calls onExpire once when it hits zero.
 * Resets automatically whenever resetKey changes (e.g. new question).
 */
const Timer = ({ seconds = 120, onExpire, resetKey }) => {
  const [remaining, setRemaining] = useState(seconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    setRemaining(seconds);
    expiredRef.current = false;
  }, [resetKey, seconds]);

  useEffect(() => {
    if (remaining <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true;
        onExpire?.();
      }
      return;
    }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining, onExpire]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");
  const isLow = remaining <= 20;

  return (
    <div
      className={`flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium ${
        isLow ? "text-error animate-pulseSlow" : "text-text/80"
      }`}
    >
      <Clock size={14} />
      {mins}:{secs}
    </div>
  );
};

export default Timer;
