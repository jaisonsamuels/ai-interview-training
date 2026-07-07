import { motion } from "framer-motion";
import { Feather, Flame, Skull } from "lucide-react";

const CONFIG = {
  Beginner: { icon: Feather, color: "text-success", desc: "Fundamentals & core concepts" },
  Intermediate: { icon: Flame, color: "text-warning", desc: "Real-world scenarios & tradeoffs" },
  Advanced: { icon: Skull, color: "text-error", desc: "Deep internals & system-level thinking" },
};

const DifficultyCard = ({ level, selected, onClick }) => {
  const { icon: Icon, color, desc } = CONFIG[level];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={`flex flex-col items-center gap-3 rounded-xl border p-8 text-center transition-colors ${
        selected ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-card hover:border-primary/40"
      }`}
    >
      <Icon size={28} className={color} />
      <span className="font-heading font-medium">{level}</span>
      <p className="text-xs text-text/50">{desc}</p>
    </motion.button>
  );
};

export default DifficultyCard;
