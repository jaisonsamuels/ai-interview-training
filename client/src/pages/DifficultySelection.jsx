import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import DifficultyCard from "../components/interview/DifficultyCard";
import { startInterview } from "../services/interviewService";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const DifficultySelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const category = location.state?.category;

  const [selected, setSelected] = useState(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");

  // Guard against direct navigation without a category chosen first.
  if (!category) {
    navigate("/categories");
    return null;
  }

  const handleStart = async () => {
    if (!selected) return;
    setStarting(true);
    setError("");
    try {
      const interview = await startInterview(category, selected, 5);
      navigate(`/interview/${interview._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-semibold">
          {category}: choose your difficulty
        </h1>
        <p className="mt-1 text-text/60">The AI will tailor questions to this level.</p>
      </motion.div>

      {error && (
        <div className="mt-4 rounded-lg border border-error/40 bg-error/10 px-3 py-2 text-sm text-error">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {LEVELS.map((level) => (
          <DifficultyCard
            key={level}
            level={level}
            selected={selected === level}
            onClick={() => setSelected(level)}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleStart}
          disabled={!selected || starting}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-40"
        >
          {starting ? (
            <>
              <Loader2 size={15} className="animate-spin" /> Generating questions...
            </>
          ) : (
            <>
              Start Interview <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default DifficultySelection;
