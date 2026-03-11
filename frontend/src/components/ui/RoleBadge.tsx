"use client";

import { ShieldCheck, Star, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

interface RoleBadgeProps {
  role: UserRole;
  className?: string;
  showIcon?: boolean;
}

export const RoleBadge = ({
  role,
  className,
  showIcon = true,
}: RoleBadgeProps) => {
  const config = {
    STUDENT: {
      label: "Étudiant",
      styles: "border-blue-500/30 text-blue-500 bg-blue-500/5",
      icon: <User size={10} />,
    },
    VIP: {
      label: "VIP",
      styles:
        "border-amber-500/30 text-amber-500 bg-amber-500/5 shadow-[0_0_10px_rgba(245,158,11,0.1)]",
      icon: <Star size={10} />,
    },
    ADMIN: {
      label: "Admin",
      styles: "border-red-500/30 text-red-500 bg-red-500/5",
      icon: <ShieldCheck size={10} />,
    },
  };

  const current = config[role];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[8px] font-black uppercase tracking-[0.2em] transition-all",
        current.styles,
        className,
      )}
    >
      {showIcon && current.icon}
      {current.label}
    </div>
  );
};
