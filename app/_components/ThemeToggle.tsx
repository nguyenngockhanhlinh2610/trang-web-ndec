"use client";

import { useCallback, useEffect, useState } from "react";
import { ShaderButtons } from "./threeui/ShaderButtons";

const STORAGE_KEY = "ndec-theme";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [initialMode, setInitialMode] = useState<"light" | "dark">("light");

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
    document.documentElement.classList.toggle("dark", saved === "dark");
    setInitialMode(saved);
    setMounted(true);
  }, []);

  const handleToggle = useCallback((isDark: boolean) => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Bỏ qua nếu localStorage bị chặn
    }
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
      aria-label="Chuyển đổi chế độ sáng tối"
    >
      <div className="shader-frame theme-switch-frame">
        <ShaderButtons
          variant="light-switch"
          mode={initialMode}
          hue={0}
          saturation={1.0}
          brightness={1.0}
          onToggle={handleToggle}
        />
      </div>
    </div>
  );
}
