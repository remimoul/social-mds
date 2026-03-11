"use client";

import { motion } from "framer-motion";

export const ActivityChart = () => {
  const data = [
    { label: "Jan", value: 40 },
    { label: "Feb", value: 70 },
    { label: "Mar", value: 45 },
    { label: "Apr", value: 90 },
    { label: "May", value: 65 },
    { label: "Jun", value: 80 },
    { label: "Jul", value: 50 },
    { label: "Aug", value: 100 },
    { label: "Sep", value: 85 },
    { label: "Oct", value: 60 },
    { label: "Nov", value: 75 },
    { label: "Dec", value: 95 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">
          Activité du réseau (12 mois)
        </h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[8px] font-black uppercase text-muted tracking-widest">
              Scoops
            </span>
          </div>
        </div>
      </div>

      {/* Simplified Visual Chart */}
      <div className="h-64 flex items-end gap-2 px-4">
        {data.map((item) => (
          <motion.div
            key={item.label}
            initial={{ height: 0 }}
            animate={{ height: `${item.value}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative group"
          >
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
              {item.value * 12} posts
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-between px-4">
        {data
          .filter((_, i) => i % 2 === 0)
          .map((item) => (
            <span
              key={item.label}
              className="text-[8px] font-black uppercase text-muted tracking-widest"
            >
              {item.label}
            </span>
          ))}
      </div>
    </div>
  );
};
