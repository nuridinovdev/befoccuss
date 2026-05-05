import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAnalytics } from "../services/statsApi";
import "./Analytics.css";

export default function Analytics() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [data, setData] = useState({
    totalFocus: 0,
    sessions: 0,
    xp: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    dailyGoal: 120,
    todayFocus: 0,
    todaySessions: 0,
    daily: [],
  });

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getAnalytics();

      setData({
        totalFocus: res?.totalFocus || 0,
        sessions: res?.sessions || 0,
        xp: res?.xp || 0,
        level: res?.level || 1,
        streak: res?.streak || 0,
        bestStreak: res?.bestStreak || 0,
        dailyGoal: res?.dailyGoal || 120,
        todayFocus: res?.todayFocus || 0,
        todaySessions: res?.todaySessions || 0,
        daily: Array.isArray(res?.daily) ? res.daily : [],
      });
    } catch (err) {
      console.error("Analytics error:", err);
      setError("Backend analytics ҷавоб надод. Server 5175-ро санҷ.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const dailyProgress = Math.min(
    100,
    Math.round((data.todayFocus / data.dailyGoal) * 100)
  );

  const maxDaily = useMemo(() => {
    if (!data.daily.length) return 1;
    return Math.max(...data.daily.map((d) => d.minutes || 0), 1);
  }, [data.daily]);

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loader">
          <div className="loader-circle" />
          <h2>Loading analytics...</h2>
          <p>Маълумот аз MongoDB гирифта шуда истодааст</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div>
          <h1>BeFocus Analytics</h1>
          <p>Real productivity stats аз backend + MongoDB</p>
        </div>

        <button onClick={() => navigate("/dashboard")}>← Dashboard</button>
      </header>

      {error && (
        <div className="error-box">
          <div>
            <strong>Connection problem</strong>
            <p>{error}</p>
          </div>

          <button onClick={loadAnalytics}>Retry</button>
        </div>
      )}

      <section className="today-card">
        <div>
          <span>Today Focus</span>
          <strong>
            {data.todayFocus}
            <small> min</small>
          </strong>
          <p>
            {data.todaySessions} sessions today · Goal {data.dailyGoal} min
          </p>
        </div>

        <div className="goal-ring" style={{ "--p": `${dailyProgress}%` }}>
          <span>{dailyProgress}%</span>
        </div>
      </section>

      <section className="analytics-grid">
        <div className="analytics-card">
          <span>Total Focus</span>
          <strong>{data.totalFocus}</strong>
          <p>minutes</p>
        </div>

        <div className="analytics-card">
          <span>Sessions</span>
          <strong>{data.sessions}</strong>
          <p>completed</p>
        </div>

        <div className="analytics-card">
          <span>XP</span>
          <strong>{data.xp}</strong>
          <p>level {data.level}</p>
        </div>

        <div className="analytics-card">
          <span>Streak</span>
          <strong>🔥 {data.streak}</strong>
          <p>best {data.bestStreak} days</p>
        </div>
      </section>

      <section className="chart-card">
        <div className="chart-header">
          <div>
            <h2>Daily Focus Chart</h2>
            <p>Охирин рӯзҳое, ки focus session доштӣ</p>
          </div>

          <button onClick={loadAnalytics}>Refresh</button>
        </div>

        {data.daily.length === 0 ? (
          <div className="empty-chart">
            <h3>Ҳоло маълумот нест</h3>
            <p>Як focus session анҷом деҳ, баъд график пайдо мешавад.</p>
          </div>
        ) : (
          <div className="bar-chart">
            {data.daily.map((day) => {
              const height = Math.max(
                10,
                Math.round(((day.minutes || 0) / maxDaily) * 190)
              );

              return (
                <div className="bar-item" key={day.date}>
                  <div className="bar-wrap">
                    <div className="bar" style={{ height: `${height}px` }} />
                  </div>

                  <strong>{day.minutes || 0}</strong>
                  <span>{day.date?.slice(5) || day.date}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}