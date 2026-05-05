import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5175";

export default function AIFocusCoach({ userId = "guest", language = "tg" }) {
  const [coach, setCoach] = useState(null);
  const [mood, setMood] = useState("calm");
  const [loading, setLoading] = useState(false);

  const getCoach = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/api/ai/focus-coach`, {
        userId,
        mood,
        language,
      });

      setCoach(res.data.coach);
    } catch (err) {
      setCoach({
        title: "Focus Coach",
        message: "AI ҳоло дастрас нест. Як task интихоб кун ва 25 дақиқа focus кун.",
        nextAction: "Focus оғоз кун",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white/10 border border-white/10 p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl font-bold">🤖 AI Focus Coach</h2>
          <p className="text-sm opacity-70">Smart advice барои focus-и имрӯза</p>
        </div>

        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="bg-black/30 border border-white/10 rounded-xl px-3 py-2"
        >
          <option value="calm">Calm</option>
          <option value="strict">Strict</option>
          <option value="friendly">Friendly</option>
        </select>
      </div>

      <button
        onClick={getCoach}
        disabled={loading}
        className="w-full rounded-2xl bg-indigo-600 hover:bg-indigo-500 transition px-4 py-3 font-semibold disabled:opacity-60"
      >
        {loading ? "AI фикр карда истодааст..." : "Get AI Advice"}
      </button>

      {coach && (
        <div className="mt-5 rounded-2xl bg-black/20 p-4 border border-white/10">
          <h3 className="font-bold text-lg">{coach.title}</h3>
          <p className="mt-2 opacity-90">{coach.message}</p>
          <div className="mt-4 text-sm font-semibold text-indigo-300">
            Next: {coach.nextAction}
          </div>
        </div>
      )}
    </div>
  );
}