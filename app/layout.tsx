// app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";
import { AuthProvider } from "@/auth/useAuth";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import ToastProvider from "@/components/ToastProvider";
import RequireRoute from "@/auth/RequireRoute";

export const metadata = {
  title: "Commodities Management",
  description: "Demo app — in-memory + vanilla hooks",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        <AuthProvider>
          <RequireRoute>
            <div className="min-h-screen flex">
              <Sidebar />
              <div className="flex-1 flex flex-col min-h-screen">
                <Navbar />
                <main className="p-6 flex-1 max-w-6xl w-full mx-auto">
                  {children}
                </main>
              </div>
            </div>
            <ToastProvider />
          </RequireRoute>
        </AuthProvider>
      </body>
    </html>
  );
}
