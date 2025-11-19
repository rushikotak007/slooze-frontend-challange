// components/ThemeToggle.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const OPTIONS: { key: "light" | "dark" | "system"; label: string; emoji: string }[] = [
  { key: "light", label: "Light", emoji: "☀️" },
  { key: "dark", label: "Dark", emoji: "🌙" },
  { key: "system", label: "System", emoji: "💻" },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const current = OPTIONS.find(o => o.key === theme) ?? OPTIONS[2];

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(v => !v)}
        aria-haspopup
        aria-expanded={open}
        className="flex items-center gap-2 px-3 py-1 rounded-md border bg-white/60 dark:bg-slate-800/60 backdrop-blur transition-colors duration-300"
      >
        <span className="text-sm">{current.emoji}</span>
        <span className="text-sm hidden sm:inline">{current.label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white dark:bg-slate-800 border dark:border-slate-700 z-50 overflow-hidden"
            onMouseLeave={() => setOpen(false)}
          >
            <div className="py-1">
              {OPTIONS.map(opt => (
                <button
                  key={opt.key}
                  onClick={() => {
                    setTheme(opt.key);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 ${
                    theme === opt.key ? "font-semibold" : "font-normal"
                  }`}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
