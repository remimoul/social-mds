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
        "relative flex items-center justify-center gap-2 rounded-full font-black uppercase tracking-widest transition-all overflow-hidden",
        isFollowing
          ? "bg-white/5 border border-white/10 text-white/40 hover:text-red-500 hover:border-red-500/30 hover:bg-red-500/5 group/unfollow"
          : "bg-white text-black hover:scale-105 active:scale-95 shadow-xl",
        size === "sm" ? "px-4 py-1.5 text-[8px]" : "px-6 py-2.5 text-[9px]",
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2"
          >
            <span className="group-hover/unfollow:hidden flex items-center gap-2">
              <UserCheck size={size === "sm" ? 12 : 14} /> Suivi
            </span>
            <span className="hidden group-hover/unfollow:inline">
              Se désabonner
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="follow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2"
          >
            <UserPlus size={size === "sm" ? 12 : 14} /> Suivre
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
};
