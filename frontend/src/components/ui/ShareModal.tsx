"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Linkedin, MessageCircle, Twitter, X } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/context/ToastContext";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  scoopUrl: string;
}

export const ShareModal = ({ isOpen, onClose, scoopUrl }: ShareModalProps) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(scoopUrl);
    setCopied(true);
    showToast("Lien copié dans le presse-papier !");
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      icon: <MessageCircle size={20} />,
      label: "Message",
      color: "bg-blue-500",
      action: () => showToast("Bientôt disponible"),
    },
    {
      icon: <Twitter size={20} />,
      label: "Twitter",
      color: "bg-sky-400",
      action: () =>
        window.open(
          `https://twitter.com/intent/tweet?url=${scoopUrl}`,
          "_blank",
        ),
    },
    {
      icon: <Linkedin size={20} />,
      label: "LinkedIn",
      color: "bg-blue-700",
      action: () =>
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${scoopUrl}`,
          "_blank",
        ),
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[250] cursor-pointer"
          />
          <div className="fixed inset-0 flex items-center justify-center z-[251] pointer-events-none p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-sm glass-card rounded-[2.5rem] border border-foreground/10 shadow-2xl overflow-hidden pointer-events-auto bg-background/95 dark:bg-[#0f172a]"
            >
              <div className="px-8 py-6 border-b border-foreground/5 flex items-center justify-between">
                <h2 className="text-sm font-black uppercase tracking-widest text-foreground">
                  Partager le Scoop
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Icons Grid */}
                <div className="grid grid-cols-3 gap-4">
                  {shareOptions.map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={option.action}
                      className="flex flex-col items-center gap-3 group"
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl ${option.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
                      >
                        {option.icon}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Link Copy Area */}
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted ml-2">
                    Lien direct
                  </p>
                  <div className="glass-card bg-foreground/5 dark:bg-black/20 border-foreground/5 rounded-2xl p-2 flex items-center gap-3">
                    <div className="flex-grow px-3 overflow-hidden">
                      <p className="text-[10px] text-muted truncate font-mono">
                        {scoopUrl}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${copied ? "bg-green-500 text-white" : "bg-foreground text-background hover:scale-105"}`}
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
