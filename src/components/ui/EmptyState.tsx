"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "py-24 text-center glass-card rounded-[3rem] border-white/5 border-dashed bg-white/5 space-y-6 px-8",
        className,
      )}
    >
      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5 shadow-inner">
        <Icon size={32} className="text-white/10" />
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-black uppercase tracking-tight text-white/80">
          {title}
        </h2>
        {description && (
          <p className="text-white/40 italic text-sm max-w-xs mx-auto leading-relaxed">
            {description}
          </p>
        )}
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
    </motion.div>
  );
};
