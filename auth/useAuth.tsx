// auth/useAuth.tsx
"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Role = "MANAGER" | "STORE_KEEPER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;   // <- added
  login: (u: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  function init() {
    const raw = localStorage.getItem("app_user");
    if (raw) setUser(JSON.parse(raw) as User);
    setLoading(false);
  }

  init();
}, []);


  const login = (u: User) => {
    setUser(u);
    localStorage.setItem("app_user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("app_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
