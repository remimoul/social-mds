"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface ThemeToggleProps {
  /** Icon-only variant (no "Clair" / "Sombre" labels) */
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className={compact ? "w-16 h-8" : "w-[88px] h-9"} />;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      role="group"
      aria-label="Choisir le thème"
      className={`flex rounded-full border border-foreground/10 bg-foreground/5 p-0.5 overflow-hidden ${compact ? "w-fit" : ""}`}
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={!isDark}
        aria-label="Mode clair"
        className={`flex items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ${
          compact ? "w-8 h-8" : "gap-1.5 min-w-[40px] h-8"
        } ${
          !isDark
            ? "bg-amber-400/20 text-amber-600 dark:text-amber-400 shadow-sm"
            : "text-muted hover:text-foreground hover:bg-foreground/5"
        }`}
      >
        <Sun size={compact ? 14 : 16} strokeWidth={2.5} />
        {!compact && <span className="text-[10px] uppercase tracking-wider">Clair</span>}
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={isDark}
        aria-label="Mode sombre"
        className={`flex items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ${
          compact ? "w-8 h-8" : "gap-1.5 min-w-[40px] h-8"
        } ${
          isDark
            ? "bg-slate-700/50 text-blue-200 dark:bg-slate-600/60 dark:text-blue-100 shadow-sm"
            : "text-muted hover:text-foreground hover:bg-foreground/5"
        }`}
      >
        <Moon size={compact ? 14 : 16} strokeWidth={2.5} />
        {!compact && <span className="text-[10px] uppercase tracking-wider">Sombre</span>}
      </button>
    </div>
  );
}
