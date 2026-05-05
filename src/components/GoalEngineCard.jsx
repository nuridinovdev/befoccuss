import {
  GOAL_TYPES,
  INTENSITY_LEVELS,
  getGoalAdvice,
  getRecommendedGoal,
  saveGoalEngine,
} from "../utils/goalEngine";
 
export default function GoalEngineCard({
  goalType,
  setGoalType,
  intensity,
  setIntensity,
  dailyFocus,
  dailyGoal,
  handleGoalChange,
}) {
  const recommendedGoal = getRecommendedGoal(intensity);
 
  const advice = getGoalAdvice({
    goalType,
    dailyFocus,
    dailyGoal,
  });
 
  const changeGoalType = (value) => {
    setGoalType(value);
    saveGoalEngine({ goalType: value, intensity });
  };
 
  const changeIntensity = (value) => {
    setIntensity(value);
    saveGoalEngine({ goalType, intensity: value });
 
    const nextGoal = getRecommendedGoal(value);
    handleGoalChange(nextGoal);
  };
 
  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>🎯 Goal Engine PRO</h2>
        <span>{recommendedGoal} min</span>
      </div>
 
      <p className="coach-message">{advice}</p>
 
      <label className="coach-message">Goal Type</label>
      <select
        className="full-select"
        value={goalType}
        onChange={(e) => changeGoalType(e.target.value)}
      >
        {GOAL_TYPES.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
 
      <label className="coach-message">Intensity</label>
      <select
        className="full-select"
        value={intensity}
        onChange={(e) => changeIntensity(e.target.value)}
      >
        {INTENSITY_LEVELS.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label} — {item.minutes} min
          </option>
        ))}
      </select>
    </section>
  );
}