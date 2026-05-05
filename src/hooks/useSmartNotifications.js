import { useEffect, useRef } from "react";
import { sendNotification } from "../utils/notify";

export default function useSmartNotifications({
  enabled,
  isRunning,
  mode,
  timeLeft,
  dailyProgress,
  dailyGoal,
}) {
  const finishSent = useRef(false);
  const goalSent = useRef(false);
  const idleTimer = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    if (timeLeft > 3) finishSent.current = false;

    if (isRunning && timeLeft === 0 && !finishSent.current) {
      finishSent.current = true;

      sendNotification({
        title: mode === "focus" ? "Focus done ✅" : "Break done 🔥",
        body:
          mode === "focus"
            ? "Great work. Take a short break."
            : "Break finished. Back to focus.",
      });
    }
  }, [enabled, isRunning, mode, timeLeft]);

  useEffect(() => {
    if (!enabled) return;

    if (dailyProgress >= dailyGoal && !goalSent.current) {
      goalSent.current = true;

      sendNotification({
        title: "Daily goal completed 🎯",
        body: "Amazing! You reached your focus goal today.",
      });
    }
  }, [enabled, dailyProgress, dailyGoal]);

  useEffect(() => {
    if (!enabled) return;

    clearTimeout(idleTimer.current);

    if (!isRunning) {
      idleTimer.current = setTimeout(() => {
        sendNotification({
          title: "Ready to focus?",
          body: "Start one 25-minute session and keep your streak alive.",
        });
      }, 1000 * 60 * 30);
    }

    return () => clearTimeout(idleTimer.current);
  }, [enabled, isRunning]);
}