"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 sm:w-32 sm:h-32 rounded-[2.5rem] sm:rounded-[3.5rem] bg-foreground/[0.03] border border-foreground/10 flex items-center justify-center mb-8 sm:mb-10 relative group"
      >
        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <Icon
          size={48}
          className="text-muted group-hover:text-blue-500 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12"
        />
      </motion.div>
      <div className="space-y-2 sm:space-y-3 mb-8 sm:mb-10">
        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-[0.2em] text-foreground">
          {title}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-muted max-w-sm leading-relaxed uppercase tracking-widest">
          {description}
        </p>
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-8 py-4 rounded-full bg-white text-black font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
