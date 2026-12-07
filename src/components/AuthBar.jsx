import { useAuth } from "../context/AuthContext";
import "./AuthBar.css";

export default function AuthBar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="auth-bar">
      <span className="auth-bar-name">Hi, {user.username}</span>
      <button type="button" className="button button-outline button-sm" onClick={logout}>
        Log out
      </button>
    </div>
  );
}
