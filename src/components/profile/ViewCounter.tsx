"use client";

import { Eye } from "lucide-react";

interface ViewCounterProps {
  count: number;
}

export const ViewCounter = ({ count }: ViewCounterProps) => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted font-medium bg-foreground/5 border border-foreground/10 px-2 py-0.5 rounded-md">
      <Eye size={14} className="text-muted" />
      <span>{count.toLocaleString()} vues</span>
    </div>
  );
};
