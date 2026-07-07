import { motion } from "framer-motion";

/**
 * Reusable loading indicator.
 * - fullScreen: centers a spinner in the viewport (route-level loading)
 * - inline: small spinner for buttons
 */
const Loader = ({ fullScreen = false, label = "Loading..." }) => {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="h-10 w-10 rounded-full border-4 border-border border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      />
      {label && <p className="text-sm text-text/60">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export const SkeletonCard = () => (
  <div className="skeleton h-32 w-full rounded-xl border border-border" />
);

export default Loader;
