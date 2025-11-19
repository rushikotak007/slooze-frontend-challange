// components/ui/Card.tsx
import React from "react";
export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-sm border p-4 ${className || ""}`}>{children}</div>;
}
