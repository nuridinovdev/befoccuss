import { getCoachMessage, getCoachTone } from "../utils/coachBrain";

export default function AdvancedCoachCard({
  personality,
  setPersonality,
  dailyFocus,
  dailyGoal,
  sessions,
  streak,
}) {
  const message = getCoachMessage({
    personality,
    dailyFocus,
    dailyGoal,
    sessions,
    streak,
  });

  const tone = getCoachTone(personality);

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🧠 AI Coach Pro</h2>
        <span>{tone}</span>
      </div>

      <select
        className="full-select"
        value={personality}
        onChange={(e) => setPersonality(e.target.value)}
      >
        <option value="calm">Calm</option>
        <option value="strict">Strict</option>
        <option value="motivational">Motivational</option>
        <option value="mentor">Senior Mentor</option>
      </select>

      <p className="coach-message">{message}</p>
    </section>
  );
}