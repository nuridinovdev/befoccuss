export const LAYOUT_MODES = [
  { id: "laptop", label: "💻 Laptop" },
  { id: "phone", label: "📱 Phone" },
  { id: "compact", label: "✨ Compact" },
];

export function getSavedLayoutMode() {
  return localStorage.getItem("befocus_layout_mode") || "laptop";
}

export function saveLayoutMode(mode) {
  localStorage.setItem("befocus_layout_mode", mode);
}