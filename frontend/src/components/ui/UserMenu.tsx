"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Ban, Info, MoreHorizontal, User } from "lucide-react";
import { useState } from "react";

interface UserMenuProps {
  userName: string;
  onAction: (action: string) => void;
}

export const UserMenu = ({ userName, onAction }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    {
      label: "Voir le profil",
      icon: <User size={14} />,
      action: "profile",
      color: "text-blue-500",
    },
    {
      label: "Avertir",
      icon: <AlertTriangle size={14} />,
      action: "warn",
      color: "text-amber-500",
    },
    {
      label: "Bannir",
      icon: <Ban size={14} />,
      action: "ban",
      color: "text-red-500",
    },
    {
      label: "Historique",
      icon: <Info size={14} />,
      action: "logs",
      color: "text-muted",
    },
  ];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 text-muted hover:text-foreground transition-all flex items-center justify-center shadow-lg"
        aria-label={`Menu pour ${userName}`}
      >
        <MoreHorizontal size={18} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 bg-transparent border-none p-0 m-0 w-full h-full cursor-default"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le menu"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 top-full mt-3 w-56 glass-card border border-foreground/10 bg-background/95 backdrop-blur-2xl rounded-[2rem] overflow-hidden z-50 shadow-2xl py-3"
            >
              <div className="px-6 py-3 border-b border-foreground/5 mb-2">
                <p className="text-[8px] font-black uppercase tracking-widest text-muted">
                  Actions pour
                </p>
                <p className="text-[10px] font-black uppercase truncate text-foreground">
                  {userName}
                </p>
              </div>
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAction(item.action);
                    setIsOpen(false);
                  }}
                  className="w-full px-6 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted hover:text-foreground hover:bg-foreground/5 flex items-center gap-4 transition-colors"
                >
                  <div className={item.color}>{item.icon}</div>
                  {item.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
