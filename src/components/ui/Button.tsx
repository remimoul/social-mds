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
      "bg-white text-[#020617] hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-white/5",
    secondary:
      "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20",
    glass: "glass-card border-white/10 text-white/80 hover:bg-white/5",
    danger:
      "bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white",
    ghost: "text-white/40 hover:text-white hover:bg-white/5",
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
