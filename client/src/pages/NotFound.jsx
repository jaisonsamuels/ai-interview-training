import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center"
    >
      <Compass size={40} className="mb-4 text-primary animate-float" />
      <h1 className="font-heading text-5xl font-semibold">404</h1>
      <p className="mt-2 text-text/60">This page didn't make it to the interview.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
      >
        Back to Home
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
