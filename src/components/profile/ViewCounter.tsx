"use client";

import { Eye } from "lucide-react";

interface ViewCounterProps {
  count: number;
}

export const ViewCounter = ({ count }: ViewCounterProps) => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium bg-zinc-100 dark:bg-zinc-800/50 px-2 py-0.5 rounded-md">
      <Eye size={14} className="text-zinc-400" />
      <span>{count.toLocaleString()} vues</span>
    </div>
  );
};
