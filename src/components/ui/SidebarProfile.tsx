"use client";

import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";
import { RoleBadge } from "./RoleBadge";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

interface SidebarProfileProps {
  name: string;
  email: string;
  avatar: string;
  role: string;
  type: UserRole;
  isExpanded: boolean;
  variant?: "default" | "admin";
}

export const SidebarProfile = ({
  name,
  email,
  avatar,
  role,
  type,
  isExpanded,
  variant = "default",
}: SidebarProfileProps) => {
  const containerStyles = cn(
    "flex items-center gap-3 min-h-[44px] w-full rounded-full transition-all px-3 group/profile",
    variant === "admin" ? "hover:bg-red-500/10" : "hover:bg-foreground/5",
    isExpanded ? "justify-start" : "justify-center",
  );

  const avatarStyles = cn(
    "w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg shrink-0 border border-foreground/10 group-hover/profile:scale-110 transition-transform",
    variant === "admin"
      ? "bg-red-500/20 text-red-500 border-red-500/10"
      : "bg-gradient-to-tr from-blue-500 to-purple-600",
  );

  return (
    <div className={containerStyles}>
      <div className={avatarStyles}>{avatar}</div>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col overflow-hidden min-w-0 flex-1"
        >
          <div className="flex items-center gap-2">
            <p
              className={cn(
                "text-[11px] font-black uppercase tracking-tighter truncate",
                variant === "admin" ? "text-white" : "text-foreground",
              )}
            >
              {name.split(' ')[0]}
            </p>
            <RoleBadge
              role={type}
              showIcon={false}
              className={cn(
                "px-1 py-0 scale-75 origin-left shrink-0",
                variant === "admin" && "border-red-500/20 text-red-500",
              )}
            />
          </div>
          <p className="text-[9px] font-bold text-muted truncate">{email}</p>
        </motion.div>
      )}
    </div>
  );
};
