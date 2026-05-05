import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const register = async () => {
    setError("");

    if (!email || !password) {
      setError("Fill all fields");
      return;
    }

    try {
     const res = await API.post("/auth/register", {
  name,
  email,
  password,
});

      console.log("REGISTER RESPONSE:", res.data);

      // 🔥 Агар backend token диҳад
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        // fallback → login page
        navigate("/login");
      }
    } catch (err) {
      console.log("REGISTER ERROR:", err);

      if (err.code === "ERR_NETWORK") {
        setError("Backend run нест");
      } else {
        setError(err.response?.data?.error || "Register failed");
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create account</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <div className="error">{error}</div>}

        <button className="primary-btn" onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}