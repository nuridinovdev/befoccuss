export function getLevelFromXP(xp = 0) {
  return Math.floor(xp / 100) + 1;
}

export function getXPProgress(xp = 0) {
  return xp % 100;
}

export function getRankTitle(level = 1) {
  if (level >= 20) return "Focus Legend";
  if (level >= 15) return "Deep Work Master";
  if (level >= 10) return "Productivity Pro";
  if (level >= 5) return "Focus Warrior";
  return "Beginner";
}

export function getUnlocks(level = 1) {
  return [
    {
      title: "25 Min Focus",
      unlocked: level >= 1,
    },
    {
      title: "50 Min Deep Work",
      unlocked: level >= 3,
    },
    {
      title: "90 Min Beast Mode",
      unlocked: level >= 5,
    },
    {
      title: "AI Coach Pro",
      unlocked: level >= 8,
    },
    {
      title: "Luxury Themes",
      unlocked: level >= 10,
    },
  ];
}