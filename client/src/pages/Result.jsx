import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Home, RotateCcw } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { getResults } from "../services/interviewService";
import ScoreCounter from "../components/common/ScoreCounter";
import Loader from "../components/common/Loader";
import { generateReportPdf } from "../utils/generateReportPdf";

const Result = () => {
  const { interviewId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getResults(interviewId)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [interviewId]);

  if (loading) return <Loader fullScreen label="Building your report..." />;
  if (error) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center text-error">{error}</div>
    );
  }

  const { interview, recommendations } = data;
  const chartData = interview.questions.map((q, i) => ({
    name: `Q${i + 1}`,
    score: q.score ?? 0,
  }));

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card p-8 text-center"
      >
        <p className="text-sm text-text/50">{interview.category} · {interview.difficulty}</p>
        <h1 className="mt-1 font-heading text-2xl font-semibold">Interview Complete</h1>
        <div className="mt-4 flex justify-center">
          <ScoreCounter value={interview.averageScore} size="text-5xl" />
        </div>
        <p className="mt-2 text-sm text-text/50">Average score across {interview.questions.length} questions</p>

        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => generateReportPdf(interview)}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:border-secondary hover:text-secondary transition-colors"
          >
            <Download size={14} /> Download PDF
          </button>
          <Link
            to="/categories"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            <RotateCcw size={14} /> New Interview
          </Link>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:border-primary/50 transition-colors"
          >
            <Home size={14} /> Dashboard
          </Link>
        </div>
      </motion.div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-4 font-heading font-medium">Score by question</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={12} />
            <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: 8 }} />
            <Bar dataKey="score" fill="#4F46E5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {recommendations?.length > 0 && (
        <div className="mt-8 rounded-2xl border border-secondary/30 bg-secondary/5 p-6">
          <h2 className="mb-3 font-heading font-medium text-secondary">Recommended next steps</h2>
          <ul className="space-y-1.5 text-sm text-text/70">
            {recommendations.map((r, i) => (
              <li key={i}>• {r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 space-y-4">
        <h2 className="font-heading font-medium">Question breakdown</h2>
        {interview.questions.map((q, i) => (
          <div key={q._id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="font-medium text-sm">Q{i + 1}: {q.questionText}</p>
              <span className="shrink-0 text-sm font-semibold text-primary">{q.score ?? "—"}/10</span>
            </div>
            {q.userAnswer && <p className="mt-2 text-sm text-text/60">Your answer: {q.userAnswer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Result;
