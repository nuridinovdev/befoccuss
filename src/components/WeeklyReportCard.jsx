import { generateWeeklyReport } from "../utils/weeklyReport";

export default function WeeklyReportCard({
  dailyFocus,
  dailyGoal,
  sessions,
  streak,
  xp,
}) {
  const report = generateWeeklyReport({
    dailyFocus,
    dailyGoal,
    sessions,
    streak,
    xp,
  });

  return (
    <section className="panel small-panel">
      <div className="section-title">
        <h2>📊 Weekly AI Report</h2>
        <span>{report.progress}%</span>
      </div>

      <h3>{report.title}</h3>

      <p className="coach-message">{report.message}</p>

      <div className="progress-line">
        <span style={{ width: `${report.progress}%` }} />
      </div>

      <div className="achievement-list">
        {report.summary.map((item) => (
          <div className="achievement unlocked" key={item}>
            <span>✅</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}