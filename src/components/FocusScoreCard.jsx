import { useEffect, useState } from "react";
import { getAverageFocusScore, getFocusScores } from "../utils/focusScore";

export default function FocusScoreCard() {
  const [latest, setLatest] = useState(0);
  const [average, setAverage] = useState(0);

  useEffect(() => {
    const updateScore = () => {
      const scores = getFocusScores();

      setLatest(scores[0]?.score || 0);
      setAverage(getAverageFocusScore());
    };

    updateScore();

    window.addEventListener("focus-score-updated", updateScore);

    return () => {
      window.removeEventListener("focus-score-updated", updateScore);
    };
  }, []);

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🧠 Focus Score</h2>
        <span>{latest}/100</span>
      </div>

      <div className="goal-number">
        <strong>{latest}</strong>
        <span>/ 100</span>
      </div>

      <div className="progress-line">
        <span style={{ width: `${latest}%` }} />
      </div>

      <p className="coach-message">
        Average Score: <b>{average}/100</b>
      </p>
    </section>
  );
}