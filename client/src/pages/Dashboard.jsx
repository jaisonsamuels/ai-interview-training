import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Trophy, Flame, PlayCircle, PlusCircle, Zap } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { getHistory, getLeaderboard } from "../services/interviewService";
import StatsCard from "../components/dashboard/StatsCard";
import AchievementCard from "../components/dashboard/AchievementCard";
import LeaderboardCard from "../components/dashboard/LeaderboardCard";
import ProgressBar from "../components/common/ProgressBar";
import Loader, { SkeletonCard } from "../components/common/Loader";
import { getLevelProgress } from "../utils/xp";

const DAILY_CHALLENGE_CATEGORIES = ["JavaScript", "React", "System Design", "HR Interview"];

const Dashboard = () => {
  const { profile } = useAuth();
  const [history, setHistory] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [historyData, leaderboardData] = await Promise.all([getHistory(), getLeaderboard()]);
        setHistory(historyData);
        setLeaderboard(leaderboardData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (!profile) return <Loader fullScreen />;

  const { level, currentLevelXp, percent } = getLevelProgress(profile.xp);
  const inProgress = history.find((h) => h.status === "in-progress");
  const dailyChallenge =
    DAILY_CHALLENGE_CATEGORIES[new Date().getDate() % DAILY_CHALLENGE_CATEGORIES.length];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-2xl font-semibold"
      >
        Welcome back, {profile.name?.split(" ")[0]} 👋
      </motion.h1>
      <p className="mt-1 text-text/60">Here's how your interview prep is going.</p>

      {/* Level progress */}
      <div className="mt-6 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 font-medium">
            <Zap size={16} className="text-warning" /> Level {level}
          </span>
          <span className="text-text/50">{currentLevelXp} / 500 XP</span>
        </div>
        <div className="mt-3">
          <ProgressBar percent={percent} color="bg-gradient-to-r from-primary to-secondary" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatsCard icon={Target} label="Interviews Completed" value={profile.totalInterviews} />
        <StatsCard icon={Trophy} label="Average Score" value={`${profile.averageScore}/10`} accent="text-secondary" />
        <StatsCard icon={Flame} label="Current Streak" value={`${profile.streak} days`} accent="text-warning" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Left: main actions + history */}
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {inProgress ? (
              <Link
                to={`/interview/${inProgress._id}`}
                className="flex items-center gap-3 rounded-xl border border-primary bg-primary/10 p-5 hover:bg-primary/15 transition-colors"
              >
                <PlayCircle className="text-primary" size={22} />
                <div>
                  <p className="font-medium text-sm">Continue Interview</p>
                  <p className="text-xs text-text/50">{inProgress.category} · {inProgress.difficulty}</p>
                </div>
              </Link>
            ) : (
              <Link
                to="/categories"
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors"
              >
                <PlusCircle className="text-primary" size={22} />
                <div>
                  <p className="font-medium text-sm">Start New Interview</p>
                  <p className="text-xs text-text/50">Choose a category to begin</p>
                </div>
              </Link>
            )}

            <Link
              to="/categories"
              className="flex items-center gap-3 rounded-xl border border-secondary/40 bg-secondary/5 p-5 hover:bg-secondary/10 transition-colors"
            >
              <Flame className="text-secondary" size={22} />
              <div>
                <p className="font-medium text-sm">Daily Challenge</p>
                <p className="text-xs text-text/50">Today: {dailyChallenge}</p>
              </div>
            </Link>
          </div>

          <div>
            <h2 className="mb-3 font-heading font-medium">Recent Interviews</h2>
            {loading ? (
              <div className="space-y-3">
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : history.length === 0 ? (
              <div className="rounded-xl border border-border bg-card p-6 text-sm text-text/50">
                No interviews yet — start your first one above.
              </div>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 5).map((iv) => (
                  <Link
                    key={iv._id}
                    to={iv.status === "completed" ? `/result/${iv._id}` : `/interview/${iv._id}`}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-4 text-sm hover:border-primary/40 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{iv.category}</p>
                      <p className="text-xs text-text/50">{iv.difficulty} · {new Date(iv.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        iv.status === "completed" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                      }`}
                    >
                      {iv.status === "completed" ? `${iv.averageScore}/10` : "In progress"}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: achievements + leaderboard */}
        <div className="space-y-6">
          <div>
            <h2 className="mb-3 font-heading font-medium">Achievements</h2>
            <div className="space-y-2">
              <AchievementCard
                title="First Steps"
                description="Complete your first interview"
                earned={profile.totalInterviews >= 1}
              />
              <AchievementCard
                title="On a Roll"
                description="Complete 5 interviews"
                earned={profile.totalInterviews >= 5}
              />
              <AchievementCard
                title="High Scorer"
                description="Average score above 8"
                earned={profile.averageScore >= 8}
              />
            </div>
          </div>

          <LeaderboardCard users={leaderboard} currentUserId={profile._id} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
