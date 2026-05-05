export const GOAL_TYPES = [
  { id: "study", label: "📚 Study" },
  { id: "work", label: "💼 Work" },
  { id: "coding", label: "💻 Coding" },
  { id: "exam", label: "🎯 Exam Prep" },
];
 
export const INTENSITY_LEVELS = [
  { id: "light", label: "Light", minutes: 60 },
  { id: "normal", label: "Normal", minutes: 120 },
  { id: "hard", label: "Hard", minutes: 240 },
];
 
export function getSavedGoalEngine() {
  return {
    goalType: localStorage.getItem("befocus_goal_type") || "study",
    intensity: localStorage.getItem("befocus_goal_intensity") || "normal",
  };
}
 
export function saveGoalEngine({ goalType, intensity }) {
  localStorage.setItem("befocus_goal_type", goalType);
  localStorage.setItem("befocus_goal_intensity", intensity);
}
 
export function getRecommendedGoal(intensity) {
  return INTENSITY_LEVELS.find((item) => item.id === intensity)?.minutes || 120;
}
 
export function getGoalAdvice({ goalType, dailyFocus, dailyGoal }) {
  const progress = dailyGoal > 0 ? Math.round((dailyFocus / dailyGoal) * 100) : 0;
 
  if (progress >= 100) {
    return "🔥 Goal complete. Now recover and protect your streak.";
  }
 
  if (progress >= 70) {
    return "⚡ You are close. One more clean session can finish the goal.";
  }
 
  if (goalType === "coding") {
    return "💻 Start with one bug or one small feature. Do not overthink.";
  }
 
  if (goalType === "exam") {
    return "🎯 Use 25 min focus + 5 min recall. Active recall beats rereading.";
  }
 
  if (goalType === "work") {
    return "💼 Pick the highest-value task and block distractions.";
  }
 
  return "📚 Start small. One focused session is enough to build momentum.";
}