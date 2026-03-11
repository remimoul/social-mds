"use client";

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
    blue: "bg-blue-500/5 border-blue-500/20 text-blue-400/80",
    emerald: "bg-emerald-500/5 border-emerald-500/20 text-emerald-400/80",
    purple: "bg-purple-500/5 border-purple-500/20 text-purple-400/80",
    amber: "bg-amber-500/5 border-amber-500/20 text-amber-400/80",
    red: "bg-red-500/5 border-red-500/20 text-red-400/80",
    glass: "bg-white/[0.03] border-white/10 text-white/40",
  };

  const sizes = {
    xs: "px-2.5 py-0.5 text-[7px] tracking-[0.25em]",
    sm: "px-4 py-1.5 text-[8px] tracking-[0.25em]",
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
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              variant === "blue" && "bg-blue-400",
              variant === "emerald" && "bg-emerald-400",
              variant === "purple" && "bg-purple-400",
              variant === "amber" && "bg-amber-400",
              variant === "red" && "bg-red-400",
            )}
          ></span>
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              variant === "blue" && "bg-blue-500",
              variant === "emerald" && "bg-emerald-500",
              variant === "purple" && "bg-purple-500",
              variant === "amber" && "bg-amber-500",
              variant === "red" && "bg-red-500",
            )}
          ></span>
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </div>
  );
};
