import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTA = () => (
  <section className="px-6 pb-24">
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-secondary/10 p-12 text-center"
    >
      <h2 className="font-heading text-3xl font-semibold">Ready for your next interview?</h2>
      <p className="max-w-md text-text/60">
        Your first mock interview takes less than five minutes to start.
      </p>
      <Link
        to="/login"
        className="rounded-lg bg-primary px-6 py-3 font-medium text-white shadow-glow transition-transform hover:scale-105"
      >
        Start Free Practice
      </Link>
    </motion.div>
  </section>
);

export default CTA;
