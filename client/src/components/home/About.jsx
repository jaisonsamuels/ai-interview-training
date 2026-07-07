import { motion } from "framer-motion";

const steps = [
  { step: "Pick a category & difficulty", detail: "From HTML to System Design to HR — choose what you want to sharpen." },
  { step: "Answer, by voice or text", detail: "The AI asks, explains if you're stuck, then asks again." },
  { step: "Get scored and coached", detail: "Every answer gets a score, a model answer, and specific next steps." },
];

const About = () => (
  <section className="mx-auto max-w-5xl px-6 py-20">
    <div className="rounded-2xl border border-border bg-card p-8 sm:p-12">
      <h2 className="font-heading text-2xl font-semibold sm:text-3xl">How InterviewIQ works</h2>
      <p className="mt-3 max-w-2xl text-text/60">
        Built for candidates who want more than a static question bank — a interview partner
        that reacts to how you actually answer.
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="font-heading text-3xl font-semibold text-primary/40">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-heading font-medium">{s.step}</h3>
            <p className="mt-2 text-sm text-text/60">{s.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
