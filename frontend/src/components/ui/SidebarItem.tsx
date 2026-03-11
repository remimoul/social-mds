"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  active: boolean;
  isExpanded: boolean;
  className?: string;
  variant?: "default" | "danger";
  onClick?: () => void;
  badgeCount?: number;
  isVip?: boolean;
}

export const SidebarItem = ({
  icon,
  label,
  href,
  active,
  isExpanded,
  className,
  variant = "default",
  onClick,
  badgeCount,
  isVip,
}: SidebarItemProps) => {
  const baseStyles =
    "flex items-center gap-4 p-2 rounded-xl cursor-pointer transition-all min-h-[48px] relative overflow-hidden sidebar-item-premium";

  const activeStyles = active
    ? cn(
        "font-black",
        isVip
          ? "vip-item-active-premium text-amber-400"
          : "sidebar-item-active-premium text-blue-400",
      )
    : "text-muted hover:text-foreground";

  const dangerStyles = "text-red-500 hover:bg-red-500/10 font-bold";

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={label}
      className={cn(
        baseStyles,
        variant === "danger" ? dangerStyles : activeStyles,
        className,
      )}
    >
      <div
        className={cn(
          "w-10 h-10 flex items-center justify-center shrink-0 relative transition-transform duration-300",
          active && "scale-110",
        )}
      >
        <span
          className={cn(
            "transition-colors duration-300",
            active
              ? isVip
                ? "text-amber-400"
                : "text-blue-400"
              : "text-current",
          )}
        >
          {icon}
        </span>
        {badgeCount !== undefined && badgeCount > 0 && (
          <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)] border-2 border-background z-10 animate-pulse" />
        )}
      </div>
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[11px] font-black uppercase tracking-[0.2em] overflow-hidden whitespace-nowrap"
        >
          {label}
        </motion.span>
      )}
      {active && (
        <motion.div
          layoutId="active-pill"
          className={cn(
            "absolute right-0 top-2 bottom-2 w-1 rounded-l-full",
            isVip
              ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
              : "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]",
          )}
        />
      )}
    </Link>
  );
};
