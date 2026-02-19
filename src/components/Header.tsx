"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export const Header = () => {
  return (
    <header className="fixed top-8 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] max-w-7xl z-[100]">
      <nav className="glass-card px-10 py-5 flex items-center justify-between border-black/[0.05] dark:border-white/[0.1]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-slate-900 dark:bg-white rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <Zap className="text-white dark:text-slate-900 fill-current" size={16} />
          </div>
          <span className="text-sm font-black tracking-[0.2em] text-slate-900 dark:text-white uppercase">
            MDS <span className="text-slate-500 dark:text-slate-400 font-medium">SCOOP</span>
          </span>
        </motion.div>

        <div className="flex items-center gap-8">
          <ThemeToggle />
          <a
            href="#portal"
            className="px-8 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-90 transition-all active:scale-95"
          >
            Se Connecter
          </a>
        </div>
      </nav>
    </header>
  );
};
