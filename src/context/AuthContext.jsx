import { createContext, useState } from "react";

export const AuthContext = createContext();

const STORAGE_KEY = "user";

function getStoredUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  const login = (username) => {
    const newUser = { username };
    setUser(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: user !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}