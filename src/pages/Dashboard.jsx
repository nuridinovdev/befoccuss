import useSmartNotifications from "../hooks/useSmartNotifications";
import useSound from "../hooks/useSound";
import { requestNotificationPermission } from "../utils/notify";

import FocusScoreCard from "../components/FocusScoreCard";
import GamificationCard from "../components/GamificationCard";
import WeeklyReportCard from "../components/WeeklyReportCard";
import MoodThemeCard from "../components/MoodThemeCard";
import LayoutModeCard from "../components/LayoutModeCard";

import { calculateFocusScore, saveFocusScore } from "../utils/focusScore";
import { getLevelFromXP } from "../utils/gamification";
import { getSavedLayoutMode } from "../utils/layoutMode";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  TEXT,
  VOICE,
  COACH_TEXT,
  LANGUAGES,
  getVoiceLang,
} from "../utils/lang";

import {
  getAnalytics,
  saveFocusSession,
  updateDailyGoal,
} from "../services/statsApi";

import "./Dashboard.css";

const DEFAULT_DURATIONS = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 20 * 60,
};

const THEMES = ["apple", "glass", "neon", "premium", "cyber", "minimal"];

export default function Dashboard() {
  const navigate = useNavigate();
  const sound = useSound();

  const [lang, setLang] = useState("tj");

  const [theme, setTheme] = useState(
    localStorage.getItem("befocus_theme") || "neon"
  );

  const [mood, setMood] = useState(
    localStorage.getItem("befocus_mood") || "calm"
  );

  const [layoutMode, setLayoutMode] = useState(getSavedLayoutMode());
  const [coach] = useState("calm");

  const [mode, setMode] = useState("focus");
  const [seconds, setSeconds] = useState(DEFAULT_DURATIONS.focus);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(1);

  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");

  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [dailyFocus, setDailyFocus] = useState(0);
  const [dailyGoal, setDailyGoal] = useState(120);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [sessions, setSessions] = useState(0);

  const [focusMode, setFocusMode] = useState(false);
  const [status, setStatus] = useState("");
  const [loadingStats, setLoadingStats] = useState(true);

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    localStorage.getItem("notifications") === "true"
  );

  const t = TEXT?.[lang] || TEXT?.en || {};
  const voiceText = VOICE?.[lang] || VOICE?.en || {};

  const coachText =
    COACH_TEXT?.[coach]?.[lang] ||
    COACH_TEXT?.calm?.[lang] ||
    "Breathe. One task at a time.";

  const totalSeconds = DEFAULT_DURATIONS[mode] || DEFAULT_DURATIONS.focus;
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const progress = useMemo(() => {
    return Math.min(100, Math.round(((totalSeconds - seconds) / totalSeconds) * 100));
  }, [seconds, totalSeconds]);

  const circleRadius = 112;
  const circleLength = 2 * Math.PI * circleRadius;
  const circleOffset = circleLength * (1 - progress / 100);

  const dailyProgress = Math.min(
    100,
    Math.round((dailyFocus / dailyGoal) * 100)
  );

  useSmartNotifications({
    enabled: notificationsEnabled,
    isRunning: running,
    mode,
    timeLeft: seconds,
    dailyProgress: dailyFocus,
    dailyGoal,
  });

  const achievements = [
    { title: "First Focus", unlocked: sessions >= 1 },
    { title: "Deep Worker", unlocked: dailyFocus >= 50 },
    { title: "90 Min Beast", unlocked: dailyFocus >= 90 },
    { title: "Goal Crusher", unlocked: dailyFocus >= dailyGoal },
  ];

  const syncStatsToState = (data) => {
    const nextXP = data?.xp || 0;

    setXp(nextXP);
    setLevel(data?.level || getLevelFromXP(nextXP));
    setDailyFocus(data?.todayFocus || 0);
    setDailyGoal(data?.dailyGoal || 120);
    setStreak(data?.streak || 0);
    setBestStreak(data?.bestStreak || 0);
    setSessions(data?.sessions || 0);
  };

  const loadStats = useCallback(async () => {
    try {
      setLoadingStats(true);
      const data = await getAnalytics();
      syncStatsToState(data);
    } catch (error) {
      console.error("Load stats error:", error);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const speak = useCallback(
    (message) => {
      if (!message) return;
      if (!("speechSynthesis" in window)) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = getVoiceLang(lang);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;

      window.speechSynthesis.speak(utterance);
    },
    [lang]
  );

  const playSound = useCallback(
    (type) => {
      if (!sound) return;
      sound.play(type);
    },
    [sound]
  );

  const finishSession = useCallback(async () => {
    setRunning(false);
    playSound("finish");

    if (mode === "focus") {
      const focusedMinutes = Math.round(totalSeconds / 60);
      const focusScore = calculateFocusScore(focusedMinutes, true);

      saveFocusScore(focusScore);
      window.dispatchEvent(new Event("focus-score-updated"));

      try {
        const result = await saveFocusSession({
          type: "focus",
          duration: focusedMinutes,
          completed: true,
        });

        if (result?.stats) {
          syncStatsToState({
            ...result.stats,
            todayFocus: dailyFocus + focusedMinutes,
          });
        } else {
          await loadStats();
        }
      } catch (error) {
        console.error("Backend save error:", error);

        setDailyFocus((prev) => prev + focusedMinutes);
        setSessions((prev) => prev + 1);

        setXp((prev) => {
          const nextXP = prev + 25;
          setLevel(getLevelFromXP(nextXP));
          return nextXP;
        });
      }

      speak(voiceText.focusDone || "Focus completed.");

      if (round >= 4) {
        setMode("long");
        setSeconds(DEFAULT_DURATIONS.long);
        setRound(1);
      } else {
        setMode("short");
        setSeconds(DEFAULT_DURATIONS.short);
      }
    } else {
      playSound("break");
      speak(voiceText.breakDone || "Break finished.");

      setMode("focus");
      setSeconds(DEFAULT_DURATIONS.focus);
      setRound((prev) => Math.min(prev + 1, 4));
    }
  }, [
    mode,
    round,
    speak,
    voiceText,
    dailyFocus,
    loadStats,
    playSound,
    totalSeconds,
  ]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          finishSession();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, finishSession]);

  const startPause = () => {
    if (!running) {
      playSound("start");
      speak(voiceText.start || "Focus started.");
    } else {
      playSound("click");
    }

    setRunning((prev) => !prev);
  };

  const enableNotifications = async () => {
    const permission = await requestNotificationPermission();

    if (permission === "granted") {
      localStorage.setItem("notifications", "true");
      setNotificationsEnabled(true);
    } else {
      localStorage.setItem("notifications", "false");
      setNotificationsEnabled(false);
    }
  };

  const changeMode = (nextMode) => {
    playSound("click");
    setRunning(false);
    setMode(nextMode);
    setSeconds(DEFAULT_DURATIONS[nextMode]);
    setStatus("");
  };

  const setPreset = (minutesValue) => {
    playSound("click");
    setRunning(false);
    setMode("focus");
    setSeconds(minutesValue * 60);
    setStatus("");
  };

  const resetTimer = () => {
    playSound("click");
    setRunning(false);
    setSeconds(DEFAULT_DURATIONS[mode]);
    setStatus("");
  };

  const handleGoalChange = async (value) => {
    const nextGoal = Number(value);

    playSound("click");
    setDailyGoal(nextGoal);

    try {
      const result = await updateDailyGoal(nextGoal);

      if (result?.stats) {
        setDailyGoal(result.stats.dailyGoal || nextGoal);
      }
    } catch (error) {
      console.error("Goal update error:", error);
    }
  };

  const addTask = () => {
    const value = taskText.trim();
    if (!value) return;

    playSound("click");

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: value,
        done: false,
      },
    ]);

    setTaskText("");
  };

  const toggleTask = (id) => {
    playSound("click");

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    playSound("click");
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleFocusMode = () => {
    playSound("click");
    setFocusMode((prev) => !prev);
  };

  return (
    <div
      className={`dashboard theme-${theme} layout-${layoutMode} ${
        focusMode ? "focus-full" : ""
      }`}
      dir={lang === "ar" || lang === "fa" ? "rtl" : "ltr"}
    >
      {!focusMode && (
        <header className="topbar">
          <div className="brand">
            <h1>BeFocus</h1>
            <p>{coachText}</p>
          </div>

          <div className="top-actions">
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={theme}
              onChange={(e) => {
                setTheme(e.target.value);
                localStorage.setItem("befocus_theme", e.target.value);
              }}
            >
              {THEMES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button onClick={() => navigate("/profile")}>Profile</button>
            <button onClick={() => navigate("/analytics")}>Analytics</button>
          </div>
        </header>
      )}

      <main className="dashboard-layout">
        <section className="panel timer-panel">
          {!focusMode && (
            <div className="mode-switch">
              <button className="mode-main-btn" type="button">
                {mode === "focus" && "🔥 Focus"}
                {mode === "short" && "☕ Break"}
                {mode === "long" && "🌙 Long"}
              </button>

              <select
                className="mode-select"
                value={mode}
                onChange={(e) => changeMode(e.target.value)}
              >
                <option value="focus">🔥 Focus</option>
                <option value="short">☕ Break</option>
                <option value="long">🌙 Long</option>
              </select>
            </div>
          )}

          <div className={`circle-timer ${running ? "is-running" : ""}`}>
            <svg className="circle-svg" viewBox="0 0 280 280">
              <circle
                className="circle-track"
                cx="140"
                cy="140"
                r={circleRadius}
              />

              <circle
                className="circle-progress"
                cx="140"
                cy="140"
                r={circleRadius}
                strokeDasharray={circleLength}
                strokeDashoffset={circleOffset}
              />
            </svg>

            <div className={focusMode ? "timer-number focus-big-number" : "timer-number"}>
              {String(minutes).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </div>
          </div>

          {!focusMode && (
            <>
              <div className="progress-line">
                <span style={{ width: `${progress}%` }} />
              </div>

              <div className="timer-meta">
                <span>Round {round}/4</span>
                <span>{mode}</span>
              </div>
            </>
          )}

          <div
            className={
              focusMode ? "focus-only-actions" : "main-buttons modern-actions"
            }
          >
            <button className="btn primary" onClick={startPause}>
              {running ? "Pause" : "Start"}
            </button>

            {!focusMode && (
              <button className="btn ghost" onClick={resetTimer}>
                Reset
              </button>
            )}

            <button className="btn soft" onClick={toggleFocusMode}>
              {focusMode ? "Exit" : "Focus Mode"}
            </button>
          </div>

          {!focusMode && (
            <div className="preset-box">
              <div className="preset-buttons modern-presets">
                {[25, 50, 90].map((m) => (
                  <button key={m} className="preset-btn" onClick={() => setPreset(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!focusMode && !notificationsEnabled && (
            <div className="notify-inline">
              <button className="btn ghost small-btn" onClick={enableNotifications}>
                Enable Notifications
              </button>
            </div>
          )}

          {!focusMode && status && <div className="status-box">{status}</div>}
        </section>

        {!focusMode && (
          <aside className="side-column">
            <section className="panel small-panel">
              <div className="section-title">
                <h2>Daily Goal</h2>
                <span>{loadingStats ? "..." : `${dailyProgress}%`}</span>
              </div>

              <div className="goal-number">
                <strong>{dailyFocus}</strong>
                <span>/ {dailyGoal} min</span>
              </div>

              <div className="progress-line">
                <span style={{ width: `${dailyProgress}%` }} />
              </div>

              <div className="goal-buttons">
                {[60, 120, 240].map((goal) => (
                  <button
                    key={goal}
                    className={dailyGoal === goal ? "active-goal" : ""}
                    onClick={() => handleGoalChange(goal)}
                  >
                    {goal}
                  </button>
                ))}
              </div>

              <div className="mini-grid">
                <div>
                  <span>XP</span>
                  <strong>{xp}</strong>
                </div>

                <div>
                  <span>Level</span>
                  <strong>{level}</strong>
                </div>

                <div>
                  <span>Streak</span>
                  <strong>{streak}</strong>
                </div>

                <div>
                  <span>Best</span>
                  <strong>{bestStreak}</strong>
                </div>
              </div>
            </section>

            <FocusScoreCard />
            <GamificationCard xp={xp} />

            <MoodThemeCard mood={mood} setMood={setMood} setTheme={setTheme} />

            <LayoutModeCard
              layoutMode={layoutMode}
              setLayoutMode={setLayoutMode}
            />

            <WeeklyReportCard
              dailyFocus={dailyFocus}
              dailyGoal={dailyGoal}
              sessions={sessions}
              streak={streak}
              xp={xp}
            />

            <section className="panel small-panel">
              <h2>Tasks</h2>

              <div className="task-form">
                <input
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  placeholder="Write a task..."
                />

                <button onClick={addTask}>Add</button>
              </div>

              <div className="task-list">
                {tasks.length === 0 && (
                  <p className="empty-text">No tasks yet</p>
                )}

                {tasks.map((task) => (
                  <div className="task-item" key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(task.id)}
                      />

                      <span className={task.done ? "done" : ""}>
                        {task.text}
                      </span>
                    </label>

                    <button onClick={() => deleteTask(task.id)}>×</button>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel small-panel">
              <h2>Achievements</h2>

              <div className="achievement-list">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className={`achievement ${
                      item.unlocked ? "unlocked" : ""
                    }`}
                  >
                    <span>{item.unlocked ? "🏆" : "🔒"}</span>
                    <p>{item.title}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        )}
      </main>
    </div>
  );
}