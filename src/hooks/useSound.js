import { useCallback, useMemo, useState } from "react";

const SOUNDS = {
  start: "/sounds/start.mp3",
  finish: "/sounds/finish.mp3",
  break: "/sounds/break.mp3",
  click: "/sounds/click.mp3",
};

export default function useSound() {
  const [enabled, setEnabled] = useState(
    localStorage.getItem("sound") !== "false"
  );

  const [volume, setVolume] = useState(
    Number(localStorage.getItem("soundVolume")) || 0.5
  );

  const audioMap = useMemo(() => {
    const map = {};

    Object.entries(SOUNDS).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = "auto";
      map[key] = audio;
    });

    return map;
  }, []);

  const play = useCallback(
    (type = "click") => {
      if (!enabled) return;

      const audio = audioMap[type];
      if (!audio) return;

      audio.currentTime = 0;
      audio.volume = volume;
      audio.play().catch(() => {});
    },
    [enabled, volume, audioMap]
  );

  const toggleSound = () => {
    const next = !enabled;
    setEnabled(next);
    localStorage.setItem("sound", String(next));
  };

  const changeVolume = (value) => {
    const next = Number(value);
    setVolume(next);
    localStorage.setItem("soundVolume", String(next));
  };

  return {
    play,
    enabled,
    volume,
    toggleSound,
    changeVolume,
  };
}