"use client";

import { Eye } from "lucide-react";

interface ViewCounterProps {
  count: number;
  isVisible: boolean;
}

export const ViewCounter = ({ count, isVisible }: ViewCounterProps) => {
  if (!isVisible) return null;

  return (
    <div className="px-5 py-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3 group">
      <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
        <Eye size={16} className="group-hover:scale-110 transition-transform" />
      </div>
      <div>
        <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] leading-none mb-1">
          Vues totales
        </p>
        <p className="text-lg font-black text-white leading-none tracking-tight">
          {count.toLocaleString()}
        </p>
      </div>
    </div>
  );
};
