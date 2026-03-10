"use client";

import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface CampusBadgeProps {
  campus: string;
  className?: string;
  size?: "sm" | "md";
}

export const CampusBadge = ({
  campus,
  className,
  size = "md",
}: CampusBadgeProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-black uppercase tracking-[0.15em] transition-all duration-300",
        "border-2 border-blue-500 bg-blue-500/10",
        "text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500 hover:text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]",
        size === "sm" ? "px-3.5 py-1 text-[8px]" : "px-5 py-1.5 text-[10px]",
        className,
      )}
    >
      <MapPin 
        size={size === "sm" ? 12 : 14} 
        className="shrink-0" 
      />
      <span>MDS {campus}</span>
    </div>
  );
};
