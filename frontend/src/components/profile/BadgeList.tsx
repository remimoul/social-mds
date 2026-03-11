"use client";

import { motion } from "framer-motion";
import { Award, type LucideIcon, Shield, Star, Zap } from "lucide-react";
import { Tooltip } from "@/components/ui/Tooltip";
import type { Badge } from "@/types";

interface BadgeListProps {
  badges: Badge[];
}

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Zap,
  Shield,
  Star,
};

export const BadgeList = ({ badges }: BadgeListProps) => {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {badges.map((badge, index) => {
        const Icon = ICON_MAP[badge.name] || Star; // Fallback to Star if icon name doesn't match
        return (
          <Tooltip key={badge.id} content={badge.description}>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-500/20 bg-blue-500/5 text-blue-500"
            >
              <Icon size={14} />
              <span>{badge.name}</span>
            </motion.div>
          </Tooltip>
        );
      })}
    </div>
  );
};
