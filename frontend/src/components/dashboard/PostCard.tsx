"use client";

import { motion } from "framer-motion";
import { Clock, Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { formatRelativeDate } from "@/lib/utils";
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
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleConfirmDelete = () => {
    onDelete(post.id);
    setIsConfirmOpen(false);
  };

  return (
    <>
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Supprimer ce scoop ?"
        description="Cette action est irréversible. Ton scoop sera définitivement retiré."
        confirmText="Supprimer"
        variant="danger"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card p-6 rounded-[2rem] border border-foreground/10 relative overflow-visible group hover:-translate-y-2"
      >
        <div className="flex justify-between items-start mb-4 relative z-10">
          <StatusBadge status={post.status} />
          <button
            type="button"
            onClick={() => setIsConfirmOpen(true)}
            aria-label="Supprimer mon scoop"
            className="p-2 rounded-full hover:bg-red-500/10 text-muted hover:text-red-500 transition-all active:scale-90"
            title="Supprimer mon scoop"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <p className="text-foreground/90 text-sm leading-relaxed mb-6 font-medium italic">
          &ldquo;{post.content}&rdquo;
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-foreground/10 relative z-10">
          <div className="flex items-center gap-2 text-[10px] font-black text-muted uppercase tracking-widest">
            <Clock size={12} />
            {formatRelativeDate(post.createdAt)}
          </div>
        </div>
      </motion.div>
    </>
  );
};
