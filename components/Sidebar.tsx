// components/Sidebar.tsx
"use client";
import Link from "next/link";
import { useAuth } from "@/auth/useAuth";

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="w-72 border-r dark:border-slate-700 p-4 hidden md:block">
      <div className="mb-6">
        <div className="text-xl font-semibold">Slooze</div>
        <div className="text-xs text-slate-500">Commodities</div>
      </div>

      <nav className="space-y-2">
        <Link
          href="/"
          className="block py-2 px-3 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Home
        </Link>
        <Link
          href="/products/new"
          className="block py-2 px-3 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Add Product
        </Link>
        {user?.role === "MANAGER" && (
          <Link
            href="/dashboard"
            className="block py-2 px-3 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Dashboard
          </Link>
        )}
      </nav>
    </aside>
  );
}
