"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: "primary" | "secondary" | "glass" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = ({
  children,
  isLoading,
  variant = "primary",
  size = "md",
  icon,
  className,
  disabled,
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      "bg-gradient-to-b from-white/20 to-white/5 border-white/20 text-foreground hover:scale-[1.02] active:scale-[0.98] shadow-2xl high-contrast-text button-glass",
    secondary:
      "bg-gradient-to-b from-blue-500 to-blue-700 text-white border-blue-400/30 hover:from-blue-400 hover:to-blue-600 shadow-xl shadow-blue-500/30 button-glass",
    glass: "glass-card border-white/10 text-white/80 hover:bg-white/10 button-glass",
    danger:
      "bg-gradient-to-b from-red-500/20 to-red-900/30 border-red-500/40 text-red-400 hover:text-white hover:from-red-500 hover:to-red-600 shadow-[0_10px_20px_-5px_rgba(239,68,68,0.2)] button-glass",
    ghost: "text-white/40 hover:text-white hover:bg-white/5 button-glass",
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px]",
    md: "px-6 py-3 text-xs",
    lg: "px-8 py-4 text-sm",
  };

  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-full font-black uppercase tracking-widest transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};
