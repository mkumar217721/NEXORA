import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("nexora_token");

    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest("/auth/me")
      .then((response) => setUser(response.data))
      .catch(() => {
        localStorage.removeItem("nexora_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (path, credentials) => {
    const response = await apiRequest(path, {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    localStorage.setItem("nexora_token", response.token);
    setUser(response.data);
    return response.data;
  };

  const login = (credentials) => authenticate("/auth/login", credentials);
  const register = (credentials) => authenticate("/auth/signup", credentials);

  const logout = () => {
    localStorage.removeItem("nexora_token");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: Boolean(user), login, register, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
