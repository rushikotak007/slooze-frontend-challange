// components/ui/Button.tsx
import React from "react";
import clsx from "clsx";

export default function Button({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={clsx("px-4 py-2 rounded-lg shadow-sm inline-flex items-center justify-center", "bg-slate-900 text-white hover:opacity-95", className)}
    >
      {children}
    </button>
  );
}
