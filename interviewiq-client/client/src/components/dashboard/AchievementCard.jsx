import { Award } from "lucide-react";
import { motion } from "framer-motion";

const AchievementCard = ({ title, description, earned = true }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className={`flex items-center gap-3 rounded-xl border p-4 ${
      earned ? "border-warning/40 bg-warning/5" : "border-border bg-card opacity-50"
    }`}
  >
    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${earned ? "bg-warning/20 text-warning" : "bg-border/40 text-text/40"}`}>
      <Award size={18} />
    </div>
    <div>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-text/50">{description}</p>
    </div>
  </motion.div>
);

export default AchievementCard;
