"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export const CampusRanking = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border border-foreground/10 shadow-lg dark:shadow-2xl">
    <div className="flex items-center gap-3 mb-10">
      <MapPin className="text-purple-500 dark:text-purple-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-foreground">
        Engagement Campus
      </h3>
    </div>
    <div className="space-y-8">
      {[
        { name: "Paris", score: 92, color: "bg-blue-500" },
        { name: "Lyon", score: 78, color: "bg-purple-500" },
        { name: "Nantes", score: 65, color: "bg-pink-500" },
        { name: "Bordeaux", score: 45, color: "bg-cyan-500" },
      ].map((campus) => (
        <div key={campus.name} className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-muted">{campus.name}</span>
            <span className="text-foreground">{campus.score}%</span>
          </div>
          <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${campus.score}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-full ${campus.color} shadow-[0_0_15px_rgba(59,130,246,0.5)]`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);
