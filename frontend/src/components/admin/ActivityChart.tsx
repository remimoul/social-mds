"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export const ActivityChart = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border border-foreground/10 shadow-lg dark:shadow-2xl col-span-1 lg:col-span-2">
    <div className="flex items-center justify-between mb-10">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-blue-500 dark:text-blue-400" size={20} />
        <h3 className="text-sm font-black uppercase tracking-[0.3em] text-foreground">
          Activité du Campus
        </h3>
      </div>
      <div className="flex gap-4">
        {["7j", "30j", "All"].map((t) => (
          <button
            key={t}
            type="button"
            className="text-[10px] font-black uppercase tracking-widest text-muted hover:text-foreground transition-colors"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
    {/* Simplified Visual Chart */}
    <div className="h-64 flex items-end gap-2 px-4">
      {[40, 70, 45, 90, 65, 80, 50, 100, 85, 60, 75, 95].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 1, delay: i * 0.05 }}
          className="flex-grow bg-gradient-to-t from-blue-600/20 to-blue-500/60 rounded-t-lg relative group"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {h * 12} posts
          </div>
        </motion.div>
      ))}
    </div>
    <div className="mt-6 flex justify-between px-4 text-[9px] font-black text-muted uppercase tracking-widest">
      <span>Lun</span>
      <span>Mer</span>
      <span>Ven</span>
      <span>Dim</span>
    </div>
  </div>
);
