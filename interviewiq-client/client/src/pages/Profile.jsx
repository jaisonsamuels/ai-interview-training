import { motion } from "framer-motion";
import { Mail, Zap, Trophy, Flame } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { getLevelProgress } from "../utils/xp";
import ProgressBar from "../components/common/ProgressBar";

const Profile = () => {
  const { profile } = useAuth();
  if (!profile) return null;

  const { level, currentLevelXp, percent } = getLevelProgress(profile.xp);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card p-8 text-center"
      >
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} className="mx-auto h-20 w-20 rounded-full" />
        ) : (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-2xl font-semibold text-primary">
            {profile.name?.[0]?.toUpperCase()}
          </div>
        )}
        <h1 className="mt-4 font-heading text-xl font-semibold">{profile.name}</h1>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-text/50">
          <Mail size={13} /> {profile.email}
        </p>
      </motion.div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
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

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <Trophy className="mx-auto mb-2 text-secondary" size={18} />
          <p className="font-heading text-lg font-semibold">{profile.totalInterviews}</p>
          <p className="text-xs text-text/50">Interviews</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <Zap className="mx-auto mb-2 text-primary" size={18} />
          <p className="font-heading text-lg font-semibold">{profile.averageScore}/10</p>
          <p className="text-xs text-text/50">Avg Score</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <Flame className="mx-auto mb-2 text-warning" size={18} />
          <p className="font-heading text-lg font-semibold">{profile.streak}</p>
          <p className="text-xs text-text/50">Day Streak</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
