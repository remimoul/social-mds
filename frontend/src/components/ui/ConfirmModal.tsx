"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  variant?: "danger" | "warning";
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Supprimer",
  variant = "danger",
}: ConfirmModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm glass-card p-8 rounded-[2.5rem] border-foreground/10 shadow-2xl bg-background/95 dark:bg-[#0f172a] text-center"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
              variant === "danger" ? "bg-red-500/10" : "bg-amber-500/10"
            }`}>
              <AlertCircle size={32} className={variant === "danger" ? "text-red-500" : "text-amber-500"} />
            </div>
            <h4 className="text-lg font-black uppercase tracking-tight text-foreground mb-2">
              {title}
            </h4>
            <p className="text-sm text-muted font-medium mb-8 leading-relaxed">
              {description}
            </p>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-4 rounded-2xl bg-foreground/5 border border-foreground/10 text-xs font-black uppercase tracking-widest text-muted hover:text-foreground transition-all"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className={`flex-1 py-4 rounded-2xl text-white text-xs font-black uppercase tracking-widest shadow-lg transition-all ${
                  variant === "danger" 
                    ? "bg-red-600 shadow-red-600/20 hover:bg-red-500" 
                    : "bg-amber-600 shadow-amber-600/20 hover:bg-amber-500"
                }`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
