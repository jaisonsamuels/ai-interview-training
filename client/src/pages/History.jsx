import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getHistory } from "../services/interviewService";
import { SkeletonCard } from "../components/common/Loader";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getHistory()
      .then(setHistory)
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = history.filter((iv) => filter === "all" || iv.status === filter);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-2xl font-semibold">
        Interview History
      </motion.h1>

      <div className="mt-4 flex gap-2">
        {["all", "completed", "in-progress"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === f ? "bg-primary text-white" : "border border-border text-text/60 hover:border-primary/40"
            }`}
          >
            {f === "all" ? "All" : f === "completed" ? "Completed" : "In progress"}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-6 text-center text-sm text-text/50">
            No interviews found.
          </div>
        ) : (
          filtered.map((iv) => (
            <Link
              key={iv._id}
              to={iv.status === "completed" ? `/result/${iv._id}` : `/interview/${iv._id}`}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
            >
              <div>
                <p className="font-medium">{iv.category}</p>
                <p className="text-xs text-text/50">
                  {iv.difficulty} · {iv.questions.length} questions · {new Date(iv.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  iv.status === "completed" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                }`}
              >
                {iv.status === "completed" ? `${iv.averageScore}/10` : "Resume"}
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
