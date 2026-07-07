import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Bot } from "lucide-react";

const Hero = () => (
  <section className="relative overflow-hidden px-6 pt-20 pb-28 text-center">
    {/* Floating gradient orbs */}
    <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float" />
    <div className="pointer-events-none absolute top-40 right-1/4 h-72 w-72 rounded-full bg-secondary/20 blur-3xl animate-float [animation-delay:2s]" />

    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-3xl"
    >
      <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-secondary">
        <Bot size={14} /> Powered by Google Gemini AI
      </span>

      <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-6xl">
        Practice interviews with an
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> AI that actually coaches you</span>
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-lg text-text/60">
        Get real questions, clear explanations, honest evaluations, and a personalized
        plan to improve — across 18 technical and HR categories.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          to="/login"
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white shadow-glow transition-transform hover:scale-105"
        >
          Start Practicing Free <ArrowRight size={16} />
        </Link>
        <a
          href="#features"
          className="rounded-lg border border-border px-6 py-3 font-medium text-text/80 transition-colors hover:border-secondary hover:text-secondary"
        >
          See how it works
        </a>
      </div>
    </motion.div>
  </section>
);

export default Hero;
