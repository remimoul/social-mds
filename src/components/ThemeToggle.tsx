"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-20 h-10" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-20 h-10 flex items-center rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 px-1.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 group overflow-hidden"
      aria-label="Changer de thème"
    >
      {/* Background Labels */}
      <div className="absolute inset-0 flex items-center justify-between px-3 text-[7px] font-black uppercase tracking-widest pointer-events-none">
        <span
          className={`transition-opacity duration-300 ${isDark ? "opacity-40" : "opacity-0"}`}
        >
          LIGHT
        </span>
        <span
          className={`transition-opacity duration-300 ${isDark ? "opacity-0" : "opacity-40"}`}
        >
          DARK
        </span>
      </div>

      {/* Sliding Knob */}
      <div
        className={`relative w-7 h-7 rounded-full bg-white dark:bg-zinc-900 shadow-md transition-transform duration-500 ease-spring flex items-center justify-center z-10 ${
          isDark ? "translate-x-10" : "translate-x-0"
        }`}
      >
        <Sun
          className={`h-3.5 w-3.5 transition-all duration-500 ${isDark ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"} text-amber-500`}
        />
        <Moon
          className={`absolute h-3.5 w-3.5 transition-all duration-500 ${isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"} text-blue-400`}
        />
      </div>
    </button>
  );
}
