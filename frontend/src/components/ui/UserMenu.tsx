"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ChevronRight,
  Edit3,
  History,
  MoreHorizontal,
  ShieldCheck,
  User,
  UserX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface UserMenuProps {
  userName: string;
  onAction: (action: string) => void;
}

export const UserMenu = ({ userName, onAction }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const items = [
    { icon: <User size={14} />, label: "Voir le profil", action: "view" },
    { icon: <Edit3 size={14} />, label: "Éditer le rôle", action: "edit" },
    { icon: <History size={14} />, label: "Historique", action: "history" },
    { icon: <AlertTriangle size={14} />, label: "Avertir", action: "warn", variant: "warning" },
    { icon: <UserX size={14} />, label: "Bannir", action: "ban", variant: "danger" },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
          isOpen
            ? "bg-white text-black"
            : "bg-white/5 border border-white/5 text-white/40 hover:text-white hover:bg-white/10",
        )}
      >
        <MoreHorizontal size={18} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute right-0 mt-3 w-56 glass-card rounded-[2rem] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[100] py-3 overflow-hidden bg-[#0f172a]/95 backdrop-blur-2xl"
          >
            <div className="px-6 py-2 mb-2 border-b border-white/5">
              <p className="text-[8px] font-black uppercase tracking-widest text-white/20">Options Membre</p>
              <p className="text-[10px] font-black text-white/60 truncate">{userName}</p>
            </div>
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAction(item.action);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-6 py-3 flex items-center justify-between group transition-colors text-left",
                  item.variant === "danger" ? "hover:bg-red-500/10" : 
                  item.variant === "warning" ? "hover:bg-amber-500/10" : "hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "transition-colors",
                    item.variant === "danger" ? "text-red-500" : 
                    item.variant === "warning" ? "text-amber-500" : "text-blue-400"
                  )}>
                    {item.icon}
                  </span>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest transition-colors",
                    item.variant === "danger" ? "text-red-400" : 
                    item.variant === "warning" ? "text-amber-400" : "text-white/60 group-hover:text-white"
                  )}>
                    {item.label}
                  </span>
                </div>
                <ChevronRight size={12} className="text-white/10 group-hover:text-white/30" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
