import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Email ва password-ро пур кун");
      return;
    }

    if (!cleanEmail.includes("@")) {
      setError("Email дуруст нест");
      return;
    }

    setLoading(true);
    setError("");

    try {
     const res = await API.post("/auth/login", {
  email: cleanEmail,
  password,
});
  

      if (!res.data?.token) {
        setError("Token аз server наомад");
        return;
      }

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      if (err.code === "ERR_NETWORK") {
        setError("Backend кор намекунад ё port хато аст");
      } else {
        setError(err.response?.data?.error || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      login();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="subtitle">Login to BeFocus</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          disabled={loading}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <div className="password-box">
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            value={password}
            disabled={loading}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            disabled={loading}
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        <button
          type="button"
          className="primary-btn"
          onClick={login}
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="link">
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}