import API from "./api";

export const registerUser = async (payload) => {
  const res = await API.post("/api/auth/register", payload);
  return res.data;
};

export const loginUser = async (payload) => {
  const res = await API.post("/api/auth/login", payload);
  return res.data;
};

export const getMe = async () => {
  const res = await API.get("/api/auth/me");
  return res.data;
};