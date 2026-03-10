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
        "relative flex items-center justify-center gap-2 rounded-xl font-black uppercase tracking-[0.15em] transition-all duration-300 button-glass",
        isFollowing
          ? "bg-slate-900/60 border border-white/5 text-slate-500 shadow-inner group/unfollow"
          : "bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1e40af] text-white border-white/30 shadow-[0_15px_30px_-10px_rgba(37,99,235,0.6)] hover:brightness-110",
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
