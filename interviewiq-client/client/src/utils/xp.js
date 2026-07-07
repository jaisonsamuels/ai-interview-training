// XP required per level, matching the backend's formula (500 XP per level).
const XP_PER_LEVEL = 500;

export const getLevelProgress = (xp = 0) => {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const currentLevelXp = xp % XP_PER_LEVEL;
  const percent = Math.round((currentLevelXp / XP_PER_LEVEL) * 100);
  return { level, currentLevelXp, xpToNextLevel: XP_PER_LEVEL - currentLevelXp, percent };
};

export const scoreColor = (score) => {
  if (score >= 8) return "text-success";
  if (score >= 5) return "text-warning";
  return "text-error";
};
