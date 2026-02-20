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
    ? "bg-white/10 text-white font-black"
    : "text-white/40 hover:bg-white/5 hover:text-white";
  const dangerStyles = "text-red-500/60 hover:bg-red-500/10 hover:text-red-500";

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
          <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)] border-2 border-[#020617] z-10 animate-pulse" />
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
