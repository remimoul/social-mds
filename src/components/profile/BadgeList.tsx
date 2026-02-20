"use client";

import { motion } from "framer-motion";
import { Tooltip } from "@/components/ui/Tooltip";
import { Award, Star, Zap, Shield, Crown } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl?: string;
}

interface BadgeListProps {
  badges: Badge[];
}

const BADGE_ICONS: Record<string, any> = {
  "VIP": <Crown size={16} className="text-amber-400" />,
  "Scooper": <Zap size={16} className="text-blue-400" />,
  "MDS Staff": <Shield size={16} className="text-red-400" />,
  "Pionnier": <Star size={16} className="text-purple-400" />,
  "Influenceur": <Award size={16} className="text-green-400" />,
};

export const BadgeList = ({ badges }: BadgeListProps) => {
  if (!badges || badges.length === 0) {
    return (
      <div className="flex gap-2">
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center opacity-20">
          <Award size={18} className="text-white" />
        </div>
        <p className="text-[10px] font-black text-white/10 uppercase tracking-widest mt-3">Aucun badge</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((badge, index) => (
        <Tooltip key={badge.id} content={badge.description}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg hover:bg-white/10 transition-colors cursor-help group"
          >
            <div className="group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all">
              {BADGE_ICONS[badge.name] || <Award size={18} className="text-white/60" />}
            </div>
          </motion.div>
        </Tooltip>
      ))}
    </div>
  );
};
