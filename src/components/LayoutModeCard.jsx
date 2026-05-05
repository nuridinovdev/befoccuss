import { LAYOUT_MODES, saveLayoutMode } from "../utils/layoutMode";

export default function LayoutModeCard({ layoutMode, setLayoutMode }) {
  const changeLayout = (mode) => {
    setLayoutMode(mode);
    saveLayoutMode(mode);
  };

  return (
    <section className="panel small-panel luxury-card">
      <div className="section-title">
        <h2>🖥 Layout Mode</h2>
        <span>{layoutMode}</span>
      </div>

      <p className="coach-message">
        Choose how BeFocus looks on laptop or phone.
      </p>

      <div className="layout-mode-buttons">
        {LAYOUT_MODES.map((item) => (
          <button
            key={item.id}
            className={layoutMode === item.id ? "active-layout" : ""}
            onClick={() => changeLayout(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}