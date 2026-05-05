import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../pages/Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState("Loading profile...");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const profileRes = await API.get("/auth/me");
        const statsRes = await API.get("/stats/analytics");

        setUser(profileRes.data.user);
        setStats(statsRes.data);
        setStatus("");
      } catch (err) {
        console.error("PROFILE ERROR:", err);

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }

        setError(err.response?.data?.error || "Profile failed");
      }
    };

    loadProfile();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const xp = stats?.xp || 0;
  const level = stats?.level || Math.floor(xp / 100) + 1;
  const rank =
    level >= 10 ? "Focus Master" : level >= 5 ? "Deep Worker" : "Rising Starter";

  return (
    <div className="profile-page">
      <div className="profile-card">
        {status && <p className="profile-muted">{status}</p>}
        {error && <div className="profile-error">{error}</div>}

        {user && (
          <>
            <div className="profile-hero">
              <div className="avatar">
                {user.name?.charAt(0)?.toUpperCase() || "B"}
              </div>

              <div>
                <p className="profile-badge">Personal Focus Identity</p>
                <h1>{user.name || "BeFocus User"}</h1>
                <p>{user.email}</p>
              </div>
            </div>

            <div className="profile-rank">
              <span>🏆 {rank}</span>
              <strong>Level {level}</strong>
            </div>

            <div className="profile-grid">
              <div>
                <span>XP</span>
                <strong>{xp}</strong>
              </div>

              <div>
                <span>Today</span>
                <strong>{stats?.todayFocus || 0}m</strong>
              </div>

              <div>
                <span>Streak</span>
                <strong>{stats?.streak || 0}</strong>
              </div>

              <div>
                <span>Sessions</span>
                <strong>{stats?.sessions || 0}</strong>
              </div>
            </div>

            <div className="profile-progress">
              <div>
                <span>Next Level</span>
                <b>{xp % 100}/100 XP</b>
              </div>
              <div className="bar">
                <span style={{ width: `${xp % 100}%` }} />
              </div>
            </div>

            <div className="profile-actions">
              <button onClick={() => navigate("/dashboard")}>Dashboard</button>
              <button onClick={() => navigate("/analytics")}>Analytics</button>
              <button className="danger" onClick={logout}>Logout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}