"use client";

import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "ndec-theme";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let saved: "light" | "dark" = "light";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "dark" || stored === "light") {
        saved = stored;
      }
    } catch {
      // Bỏ qua nếu localStorage bị chặn
    }
    const nextDark = saved === "dark";
    document.documentElement.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
    setMounted(true);
  }, []);

  const handleToggle = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // Bỏ qua nếu localStorage bị chặn
      }
      return next;
    });
  }, []);

  return (
    <button
      type="button"
      onClick={handleToggle}
      role="switch"
      aria-checked={mounted ? isDark : false}
      aria-label={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
      title={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
      className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-border bg-surface-muted p-0.5 transition-colors hover:border-primary-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-surface text-primary shadow-sm transition-transform duration-200 ${
          mounted && isDark ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {mounted && isDark ? (
          <Moon className="h-3.5 w-3.5" />
        ) : (
          <Sun className="h-3.5 w-3.5" />
        )}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted transition-opacity duration-200 ${
          mounted && isDark ? "left-2 opacity-60" : "right-2 opacity-60"
        }`}
      >
        {mounted && isDark ? (
          <Sun className="h-3 w-3" />
        ) : (
          <Moon className="h-3 w-3" />
        )}
      </span>
    </button>
  );
}
