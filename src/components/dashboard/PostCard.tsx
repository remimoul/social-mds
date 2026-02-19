"use client";

import { motion } from "framer-motion";
import { Trash2, Clock, MapPin } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

type Post = {
  id: string;
  content: string;
  status: "VISIBLE" | "PENDING" | "REJECTED";
  createdAt: string;
};

export const PostCard = ({
  post,
  onDelete,
}: {
  post: Post;
  onDelete: (id: string) => void;
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card p-6 rounded-[2rem] border-white/10 shadow-xl relative overflow-hidden group"
    >
      <div className="flex justify-between items-start mb-4 relative z-10">
        <StatusBadge status={post.status} />
        <button
          onClick={() => onDelete(post.id)}
          className="p-2 rounded-full hover:bg-red-500/10 text-white/20 hover:text-red-500 transition-all active:scale-90"
          title="Supprimer mon scoop"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <p className="text-white/90 text-sm leading-relaxed mb-6 font-medium italic">
        &ldquo;{post.content}&rdquo;
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-white/5 relative z-10">
        <div className="flex items-center gap-2 text-[10px] font-black text-white/20 uppercase tracking-widest">
          <Clock size={12} />
          {new Date(post.createdAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>
    </motion.div>
  );
};
