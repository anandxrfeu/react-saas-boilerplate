import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  // attempt to refresh user on load if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || user) return;
    (async () => {
      try {
        const { data } = await api.get("/user/me");
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    })();
  }, []);

  const signup = async ({ fullName, email, password }) => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const { data } = await api.post("/signUp", { fullName, email, password, timezone });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const login = async ({ email, password }) => {
    const { data } = await api.post("/login", { email, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch {
      // ignore network/401 on logout
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    }
  };

  const refreshUser = async () => {
  try {
    console.log("in refreshUser().. ")
    const { data } = await api.get("/user/me");
    console.log(data)
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  } catch (_) {
    // optionally clear state on 401
  }
};

  const value = useMemo(
    () => ({ user, loading, setLoading, signup, login, logout, refreshUser}),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
