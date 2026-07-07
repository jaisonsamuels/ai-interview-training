import { motion } from "framer-motion";

/**
 * @param {number} percent - 0 to 100
 * @param {string} color - tailwind bg-* class for the fill
 */
const ProgressBar = ({ percent = 0, color = "bg-primary", height = "h-2.5", label }) => {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div>
      {label && (
        <div className="mb-1 flex justify-between text-xs text-text/60">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-card border border-border overflow-hidden`}>
        <motion.div
          className={`${height} rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
