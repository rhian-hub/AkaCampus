import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const notice = location.state?.notice;

  // On success the app swaps to the signed-in screens by itself (see App.js)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login({ username, password });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="page auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <span className="eyebrow">AKACAMPUS</span>
        <h1>Welcome back</h1>
        <p className="muted">Log in to see the colleges picked for you.</p>

        {notice && !error && <p className="auth-message auth-notice" role="status">{notice}</p>}
        {error && <p className="auth-message auth-error" role="alert">{error}</p>}

        <label className="field">
          <span>Username</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
          />
        </label>
        <label className="field">
          <span>Password</span>
          <div className="field-password">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        <button type="submit" className="button button-primary auth-submit" disabled={busy}>
          {busy ? "Logging in..." : "Log in"}
        </button>
        <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
      </form>
    </div>
  );
}
