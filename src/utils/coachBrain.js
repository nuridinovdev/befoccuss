export function getCoachMessage({ personality, dailyFocus, dailyGoal, sessions, streak }) {
  const progress = dailyGoal > 0 ? Math.round((dailyFocus / dailyGoal) * 100) : 0;

  if (personality === "strict") {
    if (progress >= 100) return "Goal complete. Good. Tomorrow repeat it.";
    if (sessions === 0) return "No excuses. Start one focus session now.";
    if (progress >= 50) return "You are halfway. Do not stop now.";
    return "Discipline first. Mood later.";
  }

  if (personality === "motivational") {
    if (progress >= 100) return "🔥 Amazing! You crushed today’s goal!";
    if (streak >= 3) return `🔥 ${streak}-day streak! Keep the fire alive.`;
    if (sessions === 0) return "One session can change your whole day. Start now!";
    return "You are building a stronger version of yourself.";
  }

  if (personality === "mentor") {
    if (progress >= 100) return "Excellent work. Now protect your recovery time.";
    if (dailyFocus < 25) return "Start small: one clean 25-minute session.";
    return "Focus is a skill. Every session trains your mind.";
  }

  return "Breathe. One task at a time.";
}

export function getCoachTone(personality) {
  const tones = {
    calm: "Calm Coach",
    strict: "Strict Coach",
    motivational: "Motivational Coach",
    mentor: "Senior Mentor",
  };

  return tones[personality] || tones.calm;
}
