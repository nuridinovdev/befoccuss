export function calculateFocusScore(minutes, completed = true) {
  let score = 0;

  if (completed) score += 50;

  if (minutes >= 25) score += 25;
  if (minutes >= 50) score += 15;
  if (minutes >= 90) score += 10;

  return Math.min(score, 100);
}

export function saveFocusScore(score) {
  const history = JSON.parse(localStorage.getItem("focusScores")) || [];

  const newItem = {
    score,
    date: new Date().toISOString(),
  };

  localStorage.setItem("focusScores", JSON.stringify([newItem, ...history]));
}

export function getFocusScores() {
  return JSON.parse(localStorage.getItem("focusScores")) || [];
}

export function getAverageFocusScore() {
  const scores = getFocusScores();

  if (scores.length === 0) return 0;

  const total = scores.reduce((sum, item) => sum + item.score, 0);

  return Math.round(total / scores.length);
}