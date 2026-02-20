"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Clock,
  Hash,
  MapPin,
  MessageSquare,
  Repeat2,
  Send,
  Share2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { MOCK_CHANNELS } from "@/lib/mockData";
import { formatRelativeDate, formatUserName } from "@/lib/utils";
import type { Comment, Scoop } from "@/types";
import { FollowButton } from "./ui/FollowButton";
import { LikeButton } from "./ui/LikeButton";
import { RoleBadge } from "./ui/RoleBadge";
import { ScoopMenu } from "./ui/ScoopMenu";
import { ShareModal } from "./ui/ShareModal";
import { ViewCounter } from "./profile/ViewCounter";

interface ScoopCardProps {
  scoop: Scoop;
  isDetailView?: boolean;
}

export const ScoopCard = ({
  scoop: initialScoop,
  isDetailView = false,
}: ScoopCardProps) => {
  const router = useRouter();
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [scoop, setScoop] = useState(initialScoop);
  const [showComments, setShowComments] = useState(isDetailView);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [commentText, setContentText] = useState("");
  const [comments, setComments] = useState<Comment[]>(
    initialScoop.id === "1"
      ? [
          {
            id: "c1",
            author: "Lucie",
            role: "B2",
            content: "C'est clair ! On va enfin pouvoir bosser ☕️",
            time: "1m",
            createdAt: new Date(Date.now() - 60000).toISOString(),
          },
        ]
      : [],
  );

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: "Rémi Moul",
      role: "Me",
      content: commentText,
      time: "Maintenant",
      createdAt: new Date().toISOString(),
    };
    setComments([newComment, ...comments]);
    setContentText("");
    setScoop((prev) => ({
      ...prev,
      stats: { ...prev.stats, comments: prev.stats.comments + 1 },
    }));
  };

  const renderContent = (text: string) => {
    return text.split(" ").map((word, i) =>
      word.startsWith("#") ? (
        <span key={i} className="text-blue-400 font-bold">
          {" "}
          {word}{" "}
        </span>
      ) : (
        `${word} `
      ),
    );
  };

  const handleCardClick = () => {
    if (!isDetailView) {
      router.push(`/scoop/${scoop.id}`);
    }
  };

  const channel = scoop.channelId
    ? MOCK_CHANNELS.find((c) => c.id === scoop.channelId)
    : null;

  const isOwner = currentUser?.handle === scoop.user.handle;

  const handleRepost = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast("Scoop partagé sur ton profil !", "success");
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onClick={handleCardClick}
        role="article"
        aria-label={`Scoop de ${scoop.user.name}`}
        className={`glass-card p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group mb-4 sm:mb-8 ${
          !isDetailView
            ? "cursor-pointer hover:bg-white/[0.02] transition-colors"
            : ""
        }`}
      >
        <div className="flex justify-between items-start mb-4 sm:mb-6 relative z-10">
          <Link 
            href={`/profile/${scoop.user.handle}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 sm:gap-4 group/user"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 border border-white/10 flex items-center justify-center text-xs sm:text-sm font-black uppercase text-white shadow-inner shrink-0 group-hover/user:border-blue-500/50 transition-colors">
              {scoop.user.avatar}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-0.5">
                <h3 className="font-black text-white text-xs sm:text-sm tracking-tight truncate group-hover/user:text-blue-400 transition-colors">
                  {formatUserName(scoop.user.name)}
                </h3>
                <RoleBadge role={scoop.user.type} />
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <p className="text-[8px] sm:text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] sm:tracking-[0.2em] truncate">
                  {scoop.user.role}
                </p>
                {channel && (
                  <>
                    <span className="text-white/10">•</span>
                    <div className="flex items-center gap-1 text-[8px] sm:text-[9px] font-black text-blue-400/60 uppercase tracking-widest truncate">
                      <Hash size={10} /> {channel.name}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-3">
            {!isOwner && (
              <div className="hidden xs:block">
                <FollowButton
                  size="sm"
                  username={scoop.user.name}
                  initialIsFollowing={false}
                />
              </div>
            )}
            <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass-card border-white/10 text-[8px] sm:text-[9px] font-black text-white/60 uppercase bg-white/5">
              <MapPin size={10} className="text-blue-500" />
              <span className="truncate max-w-[40px] sm:max-w-none">{scoop.campus}</span>
            </div>
            <div className="hidden xxs:flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass-card border-white/10 text-[8px] sm:text-[9px] font-black text-white/30 uppercase bg-white/5">
              <Clock size={10} />
              {formatRelativeDate(scoop.createdAt)}
            </div>
            <ScoopMenu
              isOwner={isOwner}
              authorName={scoop.user.name}
              onShare={() => setIsShareModalOpen(true)}
            />
          </div>
        </div>
        <p className="text-white/90 text-sm sm:text-lg leading-relaxed mb-6 sm:mb-10 font-medium italic relative z-10 px-1 sm:px-2">
          &ldquo;{renderContent(scoop.content)}&rdquo;
        </p>
        {scoop.image && (
          <div className="relative w-full h-48 sm:h-80 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden mb-6 sm:mb-10 border border-white/10 shadow-2xl">
            <Image
              src={scoop.image}
              alt="Scoop visual"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        )}
        <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-white/5 relative z-10">
          <div className="flex gap-4 sm:gap-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
              aria-label={`${scoop.stats.comments} commentaires`}
              className={`flex items-center gap-2 transition-all hover:scale-110 ${showComments ? "text-blue-400" : "text-white/40 hover:text-blue-400"}`}
            >
              <MessageSquare size={18} className="sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-black">{scoop.stats.comments}</span>
            </button>

            <button
              type="button"
              onClick={handleRepost}
              aria-label="Partager ce scoop"
              className="flex items-center gap-2 text-white/40 hover:text-green-400 transition-all hover:scale-110"
            >
              <Repeat2 size={18} className="sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-black">5</span>
            </button>
            <LikeButton
              count={scoop.stats.likes}
              initialLiked={scoop.hasLiked}
              onClick={() => {
                // Internal state is managed by LikeButton
              }}
            />

            {(isOwner || currentUser?.type === "ADMIN") && scoop.stats.views !== undefined && (
              <ViewCounter count={scoop.stats.views} />
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsShareModalOpen(true);
            }}
            aria-label="Options de partage"
            className="text-white/20 hover:text-white transition-colors p-1"
          >
            <Share2 size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
        </div>
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-6 pt-6 border-t border-white/5 space-y-6"
            >
              <div className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-black border border-white/10 shrink-0">
                  R
                </div>
                <div className="relative flex-grow">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setContentText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                    placeholder="Répondre au scoop..."
                    className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-xs outline-none focus:border-blue-500/50 pr-12 text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddComment}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all ${commentText.trim() ? "bg-blue-500 text-white" : "text-white/20"}`}
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
              <div className="space-y-4 pl-2">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300"
                  >
                    <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[9px] font-black text-white/40 shrink-0 uppercase">
                      {c.author[0]}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-white/60">
                        {c.author} • {c.role}{" "}
                        <span className="text-white/20 ml-2 font-bold uppercase tracking-tighter">
                          {formatRelativeDate(c.createdAt)}
                        </span>
                      </p>
                      <p className="text-xs text-white/80 leading-relaxed">
                        {c.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        scoopUrl={`${typeof window !== "undefined" ? window.location.origin : ""}/scoop/${scoop.id}`}
      />
    </>
  );
};
