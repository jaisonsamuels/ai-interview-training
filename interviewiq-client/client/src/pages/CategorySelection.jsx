import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getCategories } from "../services/interviewService";
import CategoryCard from "../components/interview/CategoryCard";
import { SkeletonCard } from "../components/common/Loader";

const CategorySelection = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleContinue = () => {
    if (!selected) return;
    navigate("/difficulty", { state: { category: selected } });
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-semibold">Choose a category</h1>
        <p className="mt-1 text-text/60">Pick the topic you want to practice today.</p>
      </motion.div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : categories.map((cat) => (
              <CategoryCard
                key={cat}
                name={cat}
                selected={selected === cat}
                onClick={() => setSelected(cat)}
              />
            ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleContinue}
          disabled={!selected}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-40"
        >
          Continue <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default CategorySelection;
