"use client";

import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

export const ProgramRanking = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border border-foreground/10 shadow-lg dark:shadow-2xl">
    <div className="flex items-center gap-3 mb-10">
      <BarChart3 className="text-pink-500 dark:text-pink-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-foreground">
        Top Filières
      </h3>
    </div>
    <div className="space-y-8">
      {[
        { name: "Web Design", score: 88, color: "bg-pink-500" },
        { name: "Développement", score: 82, color: "bg-blue-500" },
        { name: "Digital Marketing", score: 74, color: "bg-amber-500" },
        { name: "E-Commerce", score: 56, color: "bg-green-500" },
      ].map((prog) => (
        <div key={prog.name} className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-muted">{prog.name}</span>
            <span className="text-foreground">{prog.score}%</span>
          </div>
          <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${prog.score}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-full ${prog.color} shadow-[0_0_15px_rgba(236,72,153,0.5)]`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);
