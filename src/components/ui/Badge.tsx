"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "blue" | "emerald" | "purple" | "amber" | "red" | "glass";
  pulse?: boolean;
  className?: string;
  size?: "xs" | "sm";
}

export const Badge = ({
  children,
  icon,
  variant = "blue",
  pulse = false,
  className,
  size = "sm",
}: BadgeProps) => {
  const variants = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.1)]",
    emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]",
    purple: "bg-purple-500/10 border-purple-500/20 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.1)]",
    amber: "bg-amber-500/10 border-amber-500/20 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)]",
    red: "bg-red-500/10 border-red-500/20 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.1)]",
    glass: "bg-white/5 border-white/10 text-white/60",
  };

  const sizes = {
    xs: "px-2 py-0.5 text-[8px]",
    sm: "px-4 py-1.5 text-[10px]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border font-black uppercase tracking-widest leading-none backdrop-blur-md",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            variant === "blue" && "bg-blue-400",
            variant === "emerald" && "bg-emerald-400",
            variant === "purple" && "bg-purple-400",
            variant === "amber" && "bg-amber-400",
            variant === "red" && "bg-red-400",
          )}></span>
          <span className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            variant === "blue" && "bg-blue-500",
            variant === "emerald" && "bg-emerald-500",
            variant === "purple" && "bg-purple-500",
            variant === "amber" && "bg-amber-500",
            variant === "red" && "bg-red-500",
          )}></span>
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </div>
  );
};
