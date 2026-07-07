import { Crown } from "lucide-react";

const LeaderboardCard = ({ users = [], currentUserId }) => (
  <div className="rounded-xl border border-border bg-card p-5">
    <h3 className="mb-4 flex items-center gap-2 font-heading font-medium">
      <Crown size={18} className="text-warning" /> Leaderboard
    </h3>

    {users.length === 0 ? (
      <p className="text-sm text-text/50">No rankings yet — be the first to earn XP.</p>
    ) : (
      <ul className="space-y-2">
        {users.map((u, i) => (
          <li
            key={u._id}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
              u._id === currentUserId ? "bg-primary/10 text-primary" : "text-text/80"
            }`}
          >
            <span className="flex items-center gap-3">
              <span className="w-4 text-text/40">{i + 1}</span>
              {u.photo ? (
                <img src={u.photo} alt={u.name} className="h-6 w-6 rounded-full" />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-[10px]">
                  {u.name?.[0]?.toUpperCase()}
                </span>
              )}
              {u.name}
            </span>
            <span className="font-medium">{u.xp} XP</span>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default LeaderboardCard;
