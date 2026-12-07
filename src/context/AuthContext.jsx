import { createContext, useCallback, useContext, useMemo, useState } from "react";

/*
  Demo-grade accounts that live in this browser's localStorage (no server).
  Passwords are salted and hashed, but this is NOT real security. Replace
  this file with a real backend before storing anyone's actual account.
*/

const USERS_KEY = "akacampus.users";
const SESSION_KEY = "akacampus.session";

const AuthContext = createContext(null);

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: the session just won't persist */
  }
};

const toHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

async function hashPassword(password, salt) {
  const text = `${salt}:${password}`;
  if (crypto?.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return toHex(new Uint8Array(digest));
  }
  // crypto.subtle only exists on https or localhost; this keeps plain-http testing working
  let h = 5381;
  for (const ch of text) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0;
  return String(h);
}

const keyOf = (username) => username.trim().toLowerCase();

const publicUser = (record) => ({
  username: record.username,
  tags: record.tags || [],
  quizDone: Boolean(record.quizDone),
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const key = read(SESSION_KEY, null);
    const record = key ? read(USERS_KEY, {})[key] : null;
    return record ? publicUser(record) : null;
  });

  const signup = useCallback(async ({ username, password, confirm }) => {
    const name = (username || "").trim();
    if (!/^[A-Za-z0-9._-]{3,20}$/.test(name)) {
      throw new Error("Username must be 3 to 20 characters: letters, numbers, dot, dash or underscore.");
    }
    if ((password || "").length < 8) throw new Error("Password must be at least 8 characters.");
    if (password !== confirm) throw new Error("The two passwords don't match.");

    const users = read(USERS_KEY, {});
    if (users[keyOf(name)]) throw new Error("That username is already taken.");

    const salt = newSalt();
    const record = {
      username: name,
      salt,
      hash: await hashPassword(password, salt),
      tags: [],
      quizDone: false,
    };
    write(USERS_KEY, { ...read(USERS_KEY, {}), [keyOf(name)]: record });
    write(SESSION_KEY, keyOf(name));
    setUser(publicUser(record));
  }, []);

  const login = useCallback(async ({ username, password }) => {
    const record = read(USERS_KEY, {})[keyOf(username || "")];
    const ok = record && (await hashPassword(password || "", record.salt)) === record.hash;
    if (!ok) throw new Error("Incorrect username or password.");
    write(SESSION_KEY, keyOf(record.username));
    setUser(publicUser(record));
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    setUser(null);
  }, []);

  // Saves quiz results / tag edits for the signed-in person. patch: { tags?, quizDone? }
  const updateUser = useCallback((patch) => {
    setUser((current) => {
      if (!current) return current;
      const users = read(USERS_KEY, {});
      const key = keyOf(current.username);
      if (!users[key]) return current;
      users[key] = { ...users[key], ...patch };
      write(USERS_KEY, users);
      return publicUser(users[key]);
    });
  }, []);

  const value = useMemo(
    () => ({ user, signup, login, logout, updateUser }),
    [user, signup, login, logout, updateUser]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
