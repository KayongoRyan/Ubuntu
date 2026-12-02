import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ADMIN_PROFILE, DEMO_CREDENTIALS } from "../data/admin.js";

const STORAGE_KEY = "ubuntu:admin-session";
const AdminAuthContext = createContext(null);

function readSession() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (stored && typeof stored.email === "string") return stored;
  } catch {
    // A corrupt session should behave like a signed-out visitor.
  }
  return null;
}

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // The current session still works when storage is unavailable.
    }
  }, [user]);

  const login = useCallback((email, password) => {
    const normalised = email.trim().toLowerCase();
    if (
      normalised !== DEMO_CREDENTIALS.email ||
      password !== DEMO_CREDENTIALS.password
    ) {
      return {
        ok: false,
        message: "That email and password don’t match our records.",
      };
    }

    setUser({
      email: ADMIN_PROFILE.email,
      name: ADMIN_PROFILE.name,
      role: ADMIN_PROFILE.role,
    });
    return { ok: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [login, logout, user],
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }
  return context;
}
