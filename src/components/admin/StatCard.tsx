"use client";

import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: "up" | "down";
}

export const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  trend,
}: StatCardProps) => (
  <div className="glass-card p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
    <div className="flex justify-between items-start relative z-10">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-white/5 text-white/40">
            <Icon size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
            {title}
          </span>
        </div>
        <p className="text-4xl font-black text-white">{value}</p>
        <div
          className={`flex items-center gap-1 text-[10px] font-bold ${trend === "up" ? "text-green-400" : "text-red-400"}`}
        >
          {trend === "up" ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          <span>{change} depuis hier</span>
        </div>
      </div>
    </div>
    <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={120} />
    </div>
  </div>
);
