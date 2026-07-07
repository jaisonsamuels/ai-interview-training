import { motion } from "framer-motion";
import {
  Code2, Palette, FileJson, Atom, Server, Box, Database, Table2,
  Coffee, Terminal, Cpu, GitBranch, Network, Lock, Building2,
  Users, MessageCircle, Calculator,
} from "lucide-react";

// Maps category names to an icon for a bit of visual personality per card.
const ICONS = {
  HTML: Palette,
  CSS: Palette,
  JavaScript: FileJson,
  React: Atom,
  "Node.js": Server,
  "Express.js": Box,
  MongoDB: Database,
  SQL: Table2,
  Java: Coffee,
  Python: Terminal,
  "C++": Cpu,
  "Data Structures & Algorithms": GitBranch,
  "REST API": Network,
  Authentication: Lock,
  "System Design": Building2,
  "HR Interview": Users,
  "Communication Skills": MessageCircle,
  Aptitude: Calculator,
};

const CategoryCard = ({ name, selected, onClick }) => {
  const Icon = ICONS[name] || Code2;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={`flex flex-col items-start gap-3 rounded-xl border p-5 text-left transition-colors ${
        selected
          ? "border-primary bg-primary/10 shadow-glow"
          : "border-border bg-card hover:border-primary/40"
      }`}
    >
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${selected ? "bg-primary text-white" : "bg-primary/15 text-primary"}`}>
        <Icon size={18} />
      </div>
      <span className="font-medium text-sm">{name}</span>
    </motion.button>
  );
};

export default CategoryCard;
