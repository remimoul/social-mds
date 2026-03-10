"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
  initialLiked?: boolean;
  count: number;
  onClick?: (e: React.MouseEvent) => void;
}

export const LikeButton = ({
  initialLiked = false,
  count,
  onClick,
}: LikeButtonProps) => {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [likes, setLikes] = useState(count);
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  const handleLike = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const newState = !isLiked;
      setIsLiked(newState);
      setLikes((prev) => (newState ? prev + 1 : prev - 1));

      if (newState) {
        // Create explosion particles
        const newParticles = Array.from({ length: 6 }).map((_, i) => ({
          id: Date.now() + i,
          x: (Math.random() - 0.5) * 60,
          y: (Math.random() - 0.5) * 60,
        }));
        setParticles(newParticles);
        setTimeout(() => setParticles([]), 1000);
      }

      onClick?.(e);
    },
    [isLiked, onClick],
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleLike}
        aria-label={
          isLiked
            ? `Retirer le like (${likes} likes)`
            : `Aimer ce scoop (${likes} likes)`
        }
        className={cn(
          "flex items-center gap-2.5 transition-all hover:scale-110 relative z-10",
          isLiked ? "text-pink-500" : "text-muted hover:text-pink-500",
        )}
      >
        <motion.div
          animate={
            isLiked
              ? {
                  scale: [1, 1.5, 0.9, 1.1, 1],
                  rotate: [0, 15, -15, 0],
                }
              : { scale: 1 }
          }
          transition={{ duration: 0.4 }}
        >
          <Heart
            size={20}
            fill={isLiked ? "currentColor" : "none"}
            strokeWidth={isLiked ? 0 : 2}
          />
        </motion.div>
        <motion.span
          key={likes}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-black text-foreground"
        >
          {likes}
        </motion.span>
      </button>

      {/* Explosion Particles */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
            animate={{ opacity: 0, scale: 1, x: p.x, y: p.y }}
            exit={{ opacity: 0 }}
            className="absolute top-1/2 left-1/2 pointer-events-none"
          >
            <Heart size={8} fill="#ec4899" className="text-pink-500" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
