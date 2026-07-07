import { motion } from "framer-motion";
import { Brain, Mic, LineChart, Repeat, Trophy, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-generated questions",
    desc: "Every session pulls fresh, level-appropriate questions across 18 categories.",
  },
  {
    icon: MessageSquare,
    title: "Concept explanations",
    desc: "Stuck? The AI explains the underlying idea before re-asking the question.",
  },
  {
    icon: Mic,
    title: "Voice or text answers",
    desc: "Speak your answer naturally or type it — both are evaluated the same way.",
  },
  {
    icon: LineChart,
    title: "Detailed feedback",
    desc: "Get a score, strengths, weaknesses, and concrete suggestions per answer.",
  },
  {
    icon: Repeat,
    title: "Adaptive follow-ups",
    desc: "Weak topics resurface in later sessions so you actually close the gaps.",
  },
  {
    icon: Trophy,
    title: "XP, levels & streaks",
    desc: "Stay motivated with progress tracking, achievements, and a leaderboard.",
  },
];

const Features = () => (
  <section id="features" className="mx-auto max-w-7xl px-6 py-20">
    <div className="mb-12 text-center">
      <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Everything you need to walk in ready</h2>
      <p className="mt-3 text-text/60">One platform, six ways to actually get better.</p>
    </div>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon: Icon, title, desc }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          whileHover={{ y: -4 }}
          className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Icon size={20} />
          </div>
          <h3 className="font-heading font-medium">{title}</h3>
          <p className="mt-2 text-sm text-text/60">{desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Features;
