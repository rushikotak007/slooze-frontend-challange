"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Ensure component only renders theme AFTER mount
  useEffect(() => {
    () =>setMounted(true);

    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  if (!mounted) {
    // ❗ Render neutral placeholder to match server
    return (
      <button className="px-3 py-1 rounded border opacity-0 pointer-events-none">
        {/* placeholder to avoid layout shift */}
        Toggle
      </button>
    );
  }

  function toggle() {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    }
  }

  return (
    <button onClick={toggle} className="px-3 py-1 rounded border">
      {theme === "light" ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
