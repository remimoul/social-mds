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
      styles: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      icon: <User size={10} />,
    },
    VIP: {
      label: "VIP",
      styles:
        "bg-gradient-to-r from-amber-400/20 to-orange-500/20 text-amber-500 border-amber-500/20",
      icon: <Star size={10} fill="currentColor" />,
    },
    ADMIN: {
      label: "Admin",
      styles: "bg-red-500/10 text-red-500 border-red-500/20",
      icon: <ShieldCheck size={10} />,
    },
  };

  const current = config[role];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[8px] font-black uppercase tracking-widest",
        current.styles,
        className,
      )}
    >
      {showIcon && current.icon}
      {current.label}
    </div>
  );
};
