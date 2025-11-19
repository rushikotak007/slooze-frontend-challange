// components/Navbar.tsx
"use client";
import { useAuth } from "@/auth/useAuth";
import ThemeToggle from "./ThemeToggle";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b dark:border-slate-700">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold">Slooze</div>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        {user ? (
          <>
            <div className="text-right">
              <div className="font-medium">{user.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {user.role}
              </div>
            </div>
            <button
              className="px-3 py-1 rounded bg-red-50 text-red-600"
              onClick={() => {
                logout();
                router.replace("/login");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="px-3 py-1 rounded bg-slate-900 text-white"
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  );
}
