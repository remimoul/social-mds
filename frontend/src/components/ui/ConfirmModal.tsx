"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, AlertTriangle, Info } from "lucide-react";
import { useEffect } from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  variant?: "danger" | "warning" | "info";
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirmer",
  variant = "info",
}: ConfirmModalProps) => {
  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const getVariantStyles = () => {
    switch (variant) {
      case "danger":
        return {
          icon: <AlertCircle className="text-red-500" size={32} />,
          button: "bg-red-600 text-white hover:bg-red-500 shadow-red-900/20",
          bg: "bg-red-500/5",
        };
      case "warning":
        return {
          icon: <AlertTriangle className="text-amber-500" size={32} />,
          button:
            "bg-amber-600 text-white hover:bg-amber-500 shadow-amber-900/20",
          bg: "bg-amber-500/5",
        };
      default:
        return {
          icon: <Info className="text-blue-500" size={32} />,
          button: "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-900/20",
          bg: "bg-blue-500/5",
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[300] cursor-pointer"
          />
          <div className="fixed inset-0 flex items-center justify-center z-[301] pointer-events-none p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-sm glass-card p-10 rounded-[3rem] border border-foreground/10 shadow-2xl pointer-events-auto bg-background/95 text-center space-y-8"
            >
              <div
                className={`w-20 h-20 rounded-[2rem] ${styles.bg} border border-foreground/5 flex items-center justify-center mx-auto shadow-inner`}
              >
                {styles.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black uppercase tracking-widest text-foreground">
                  {title}
                </h3>
                <p className="text-xs font-medium text-muted leading-relaxed uppercase tracking-widest">
                  {description}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-4 rounded-2xl bg-foreground/5 border border-foreground/10 text-xs font-black uppercase tracking-widest text-muted hover:text-foreground transition-all"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95 ${styles.button}`}
                >
                  {confirmText}
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
