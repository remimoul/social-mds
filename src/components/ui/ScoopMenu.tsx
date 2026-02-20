"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BellOff,
  EyeOff,
  Flag,
  MoreHorizontal,
  Share2,
  ShieldAlert,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

interface ScoopMenuProps {
  onShare: () => void;
  authorName: string;
  isOwner?: boolean;
}

export const ScoopMenu = ({ onShare, authorName, isOwner }: ScoopMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { showToast } = useToast();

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
    { icon: <Share2 size={14} />, label: "Partager", onClick: onShare },
    {
      icon: <User size={14} />,
      label: `Profil de ${authorName.split(" ")[0]}`,
      onClick: () => {},
    },
    { 
      icon: <BellOff size={14} />, 
      label: "Masquer", 
      onClick: () => showToast("Ce scoop sera masqué pour vous.", "info") 
    },
    {
      icon: <ShieldAlert size={14} />,
      label: "Signaler",
      onClick: () => showToast("Signalement envoyé à la modération.", "error"),
      variant: "danger",
    },
  ];

  if (isOwner) {
    items.push({
      icon: <Trash2 size={14} />,
      label: "Supprimer",
      onClick: () => showToast("Scoop supprimé définitivement.", "success"),
      variant: "danger",
    });
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center transition-all",
          isOpen
            ? "bg-white text-black"
            : "text-white/20 hover:text-white hover:bg-white/5",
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
            className="absolute right-0 mt-2 w-56 glass-card rounded-2xl border-white/10 shadow-2xl z-[100] py-2 overflow-hidden bg-[#0f172a]/95 backdrop-blur-2xl"
          >
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  item.onClick();
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-4 py-3 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest transition-colors text-left",
                  item.variant === "danger"
                    ? "text-red-400 hover:bg-red-500/10"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                <span
                  className={
                    item.variant === "danger" ? "text-red-500" : "text-blue-400"
                  }
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
