import { motion } from "framer-motion";

/**
 * Small metric tile used across the dashboard (total interviews, avg score, etc).
 */
const StatsCard = ({ icon: Icon, label, value, accent = "text-primary" }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -3 }}
    className="rounded-xl border border-border bg-card p-5"
  >
    <div className="flex items-center justify-between">
      <span className="text-sm text-text/60">{label}</span>
      {Icon && <Icon size={18} className={accent} />}
    </div>
    <p className={`mt-2 font-heading text-2xl font-semibold ${accent}`}>{value}</p>
  </motion.div>
);

export default StatsCard;
