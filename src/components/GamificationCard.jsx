import {
  getLevelFromXP,
  getRankTitle,
  getUnlocks,
  getXPProgress,
} from "../utils/gamification";

export default function GamificationCard({ xp = 0 }) {
  const level = getLevelFromXP(xp);
  const progress = getXPProgress(xp);
  const rank = getRankTitle(level);
  const unlocks = getUnlocks(level);

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🎮 Gamification</h2>
        <span>LVL {level}</span>
      </div>

      <div className="goal-number">
        <strong>{xp}</strong>
        <span> XP</span>
      </div>

      <p className="coach-message">
        Rank: <b>{rank}</b>
      </p>

      <div className="progress-line">
        <span style={{ width: `${progress}%` }} />
      </div>

      <p className="coach-message">{progress}/100 XP to next level</p>

      <div className="achievement-list">
        {unlocks.map((item) => (
          <div
            key={item.title}
            className={`achievement ${item.unlocked ? "unlocked" : ""}`}
          >
            <span>{item.unlocked ? "⚡" : "🔒"}</span>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}