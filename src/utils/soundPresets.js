export const SOUND_PRESETS = [
  {
    id: "calm",
    label: "🌊 Calm",
    description: "Soft relaxing focus sounds",
  },
  {
    id: "energy",
    label: "⚡ Energy",
    description: "Sharp productive sounds",
  },
  {
    id: "deep",
    label: "🌙 Deep",
    description: "Minimal deep work sounds",
  },
  {
    id: "silent",
    label: "🔇 Silent",
    description: "No sounds",
  },
];

export function getSoundPreset() {
  return localStorage.getItem("befocus_sound_preset") || "calm";
}

export function saveSoundPreset(preset) {
  localStorage.setItem("befocus_sound_preset", preset);
}