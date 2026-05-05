import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5176/api/auth", // 🔥 муҳим
});

export default API;