export function generateWeeklyReport({ dailyFocus = 0, dailyGoal = 120, sessions = 0, streak = 0, xp = 0 }) {
  const progress = dailyGoal > 0 ? Math.round((dailyFocus / dailyGoal) * 100) : 0;

  let title = "Good start";
  let message = "Start with one clean focus session today.";

  if (progress >= 100) {
    title = "Goal crushed";
    message = "You completed your daily goal. Keep this rhythm tomorrow.";
  } else if (progress >= 70) {
    title = "Strong progress";
    message = "You are close to your goal. One more session can finish it.";
  } else if (sessions >= 2) {
    title = "Momentum building";
    message = "You already started well. Protect your next focus block.";
  }

  return {
    title,
    message,
    progress,
    summary: [
      `Focus today: ${dailyFocus}/${dailyGoal} min`,
      `Sessions: ${sessions}`,
      `Streak: ${streak} days`,
      `XP: ${xp}`,
    ],
  };
}