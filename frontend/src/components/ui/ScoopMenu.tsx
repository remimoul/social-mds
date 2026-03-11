"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BellOff,
  MoreHorizontal,
  Share2,
  ShieldAlert,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

interface ScoopMenuProps {
  onShare: () => void;
  authorName: string;
  isOwner?: boolean;
}

export const ScoopMenu = ({ onShare, authorName, isOwner }: ScoopMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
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
      onClick: () => showToast("Ce scoop sera masqué pour vous.", "info"),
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
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center transition-all",
          isOpen
            ? "bg-foreground text-background"
            : "text-muted hover:text-foreground hover:bg-foreground/5",
        )}
      >
        <MoreHorizontal size={18} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-56 glass-card rounded-2xl border-foreground/10 shadow-2xl z-9999 py-2 overflow-hidden bg-background/95 dark:bg-[#0f172a]/95 backdrop-blur-2xl"
          >
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  item.onClick();
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-4 py-3 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest transition-colors text-left",
                  item.variant === "danger"
                    ? "text-red-500 hover:bg-red-500/10"
                    : "text-muted hover:bg-foreground/5 hover:text-foreground",
                )}
              >
                <span
                  className={
                    item.variant === "danger" ? "text-red-500" : "text-blue-500"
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
