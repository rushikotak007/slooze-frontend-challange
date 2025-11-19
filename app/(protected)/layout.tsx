// app/(protected)/layout.tsx
"use client";

import RequireRoute from "@/auth/RequireRoute";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireRoute>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="p-6 max-w-6xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </RequireRoute>
  );
}
