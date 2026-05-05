import { SOUND_PRESETS, saveSoundPreset } from "../utils/soundPresets";

export default function SoundEngineCard({ soundPreset, setSoundPreset }) {
  const changePreset = (preset) => {
    setSoundPreset(preset);
    saveSoundPreset(preset);
  };

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🎧 Sound Engine</h2>
        <span>{soundPreset}</span>
      </div>

      <p className="coach-message">
        Adaptive sounds based on your focus style.
      </p>

      <div className="goal-buttons">
        {SOUND_PRESETS.map((item) => (
          <button
            key={item.id}
            className={soundPreset === item.id ? "active-goal" : ""}
            onClick={() => changePreset(item.id)}
            title={item.description}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}