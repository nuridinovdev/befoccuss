export const MOODS = [
  { id: "calm", label: "😌 Calm", theme: "soft" },
  { id: "energy", label: "⚡ Energy", theme: "cyber" },
  { id: "stress", label: "🧘 Stress", theme: "minimal" },
  { id: "deep", label: "🌙 Deep Work", theme: "space" },
  { id: "nature", label: "🌲 Nature", theme: "forest" },
];

export function getThemeByMood(mood) {
  return MOODS.find((item) => item.id === mood)?.theme || "premium";
}