import { MOODS, getThemeByMood } from "../utils/moodTheme";

export default function MoodThemeCard({ mood, setMood, setTheme }) {
  const changeMood = (nextMood) => {
    const nextTheme = getThemeByMood(nextMood);

    setMood(nextMood);
    setTheme(nextTheme);

    localStorage.setItem("befocus_mood", nextMood);
    localStorage.setItem("befocus_theme", nextTheme);
  };

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🎨 Mood UI</h2>
        <span>{mood}</span>
      </div>

      <p className="coach-message">
        UI automatically adapts to your current mood.
      </p>

      <div className="goal-buttons">
        {MOODS.map((item) => (
          <button
            key={item.id}
            className={mood === item.id ? "active-goal" : ""}
            onClick={() => changeMood(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}