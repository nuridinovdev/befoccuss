import API from "./api";

export const getAnalytics = async () => {
  const res = await API.get("/stats/analytics");
  return res.data;
};

export const saveFocusSession = async (data) => {
  const res = await API.post("/stats/session", data);
  return res.data;
};

export const updateDailyGoal = async (dailyGoal) => {
  const res = await API.put("/stats/goal", { dailyGoal });
  return res.data;
};