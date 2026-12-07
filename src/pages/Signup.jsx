import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Signup() {
  const { signup } = useAuth();
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  // Signing up logs the person in, and the app sends them to the questions (see App.js)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signup(form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="page auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <span className="eyebrow">AKACAMPUS</span>
        <h1>Create your account</h1>
        <p className="muted">Answer a few questions and get college suggestions made for you.</p>

        {error && <p className="auth-message auth-error" role="alert">{error}</p>}

        <label className="field">
          <span>Username</span>
          <input
            type="text"
            value={form.username}
            onChange={update("username")}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
          />
          <small>3 to 20 characters: letters, numbers, dot, dash or underscore.</small>
        </label>
        <label className="field">
          <span>Password</span>
          <div className="field-password">
            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={update("password")}
              autoComplete="new-password"
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <small>At least 8 characters.</small>
        </label>
        <label className="field">
          <span>Confirm password</span>
          <input
            type={showPassword ? "text" : "password"}
            value={form.confirm}
            onChange={update("confirm")}
            autoComplete="new-password"
            required
          />
        </label>

        <button type="submit" className="button button-primary auth-submit" disabled={busy}>
          {busy ? "Creating account..." : "Sign up"}
        </button>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
