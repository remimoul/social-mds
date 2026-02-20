"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, UserCheck, UserPlus } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

interface FollowButtonProps {
  initialIsFollowing?: boolean;
  username: string;
  className?: string;
  size?: "sm" | "md";
}

export const FollowButton = ({
  initialIsFollowing = false,
  username,
  className,
  size = "md",
}: FollowButtonProps) => {
  const { showToast } = useToast();
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isLoading, setIsLoading] = useState(false);

  const handleFollow = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newState = !isFollowing;
      setIsFollowing(newState);
      setIsLoading(false);
      showToast(
        newState
          ? `Vous suivez maintenant ${username}`
          : `Vous ne suivez plus ${username}`,
        "info",
      );
    }, 600);
  };

  return (
    <button
      type="button"
      onClick={handleFollow}
      disabled={isLoading}
      aria-label={
        isFollowing ? `Ne plus suivre ${username}` : `Suivre ${username}`
      }
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-xl font-black uppercase tracking-[0.1em] transition-all duration-300",
        isFollowing
          ? "bg-foreground/5 border border-foreground/10 text-muted hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 group/unfollow"
          : "bg-foreground text-background border-2 border-foreground/20 shadow-md shadow-black/10 dark:bg-white dark:text-slate-900 dark:border-white/30 dark:shadow-[0_10px_20px_rgba(255,255,255,0.15)] hover:opacity-90 hover:scale-105 active:scale-95",
        size === "sm" ? "px-4 py-2 text-[8px]" : "px-6 py-2.5 text-[9px]",
        className,
      )}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Loader2 size={size === "sm" ? 12 : 14} className="animate-spin" />
          </motion.div>
        ) : isFollowing ? (
          <motion.div
            key="following"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex items-center gap-2"
          >
            <span className="group-hover/unfollow:hidden flex items-center gap-1.5">
              <UserCheck size={size === "sm" ? 12 : 14} strokeWidth={3} /> Suivi
            </span>
            <span className="hidden group-hover/unfollow:inline">
              Quitter
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="follow"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex items-center gap-2"
          >
            <UserPlus size={size === "sm" ? 12 : 14} strokeWidth={3} /> Suivre
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
};
