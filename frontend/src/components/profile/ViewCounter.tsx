"use client";

import { Eye } from "lucide-react";

interface ViewCounterProps {
  count: number;
}

export const ViewCounter = ({ count }: ViewCounterProps) => {
  return (
    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-muted bg-foreground/5 border border-foreground/10 px-3 py-1 rounded-full">
      <Eye size={12} className="text-muted" />
      <span>{count.toLocaleString()} vues</span>
    </div>
  );
};
