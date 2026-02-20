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
}: SidebarItemProps) => {
  const baseStyles =
    "flex items-center gap-4 p-2 rounded-full cursor-pointer transition-all min-h-[44px]";
  const activeStyles = active
    ? "bg-foreground/10 text-foreground font-black"
    : "text-muted hover:bg-foreground/5 hover:text-foreground";
  const dangerStyles = "text-red-600 hover:bg-red-500/10 font-bold";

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
      <div className="w-10 h-10 flex items-center justify-center shrink-0 relative">
        {icon}
        {badgeCount !== undefined && badgeCount > 0 && (
          <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-blue-600 shadow-lg border-2 border-background z-10 animate-pulse" />
        )}
      </div>
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] font-black uppercase tracking-widest overflow-hidden whitespace-nowrap"
        >
          {label}
        </motion.span>
      )}
    </Link>
  );
};
