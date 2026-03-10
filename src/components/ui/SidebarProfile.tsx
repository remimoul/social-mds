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
    "flex items-center gap-3 min-h-[56px] w-full rounded-2xl transition-all px-3 group/profile relative overflow-hidden",
    variant === "admin" 
      ? "hover:bg-red-500/10 border border-transparent hover:border-red-500/20" 
      : type === "VIP" 
        ? "hover:bg-amber-500/5 border border-transparent hover:border-amber-500/20" 
        : "hover:bg-white/5 border border-transparent hover:border-white/10",
    !isExpanded && "justify-center px-0",
  );

  const avatarStyles = cn(
    "w-10 h-10 rounded-xl flex items-center justify-center font-black text-white shadow-xl shrink-0 border-2 transition-all duration-500 group-hover/profile:scale-110 group-hover/profile:rotate-3",
    variant === "admin"
      ? "bg-gradient-to-br from-red-500 to-red-700 border-red-400/50 shadow-red-500/20"
      : type === "VIP"
        ? "bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 border-amber-300/60 shadow-amber-500/30"
        : "bg-gradient-to-br from-slate-700 to-slate-900 border-white/10 shadow-black/40",
  );

  return (
    <div className={containerStyles}>
      <div className={avatarStyles}>
        <span className="drop-shadow-md">{avatar}</span>
      </div>
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col overflow-hidden min-w-0 flex-1"
        >
          <div className="flex items-center gap-2">
            <p
              className={cn(
                "text-[11px] font-black uppercase tracking-wider truncate",
                variant === "admin" ? "text-red-400"
                  : type === "VIP" ? "text-amber-400"
                  : "text-foreground",
              )}
            >
              {name}
            </p>
          </div>
          <p className={cn(
            "text-[9px] font-bold truncate opacity-50",
            variant === "admin" ? "text-red-200"
              : type === "VIP" ? "text-amber-200"
              : "text-blue-200"
          )}>{email}</p>
        </motion.div>
      )}
    </div>
  );
};
