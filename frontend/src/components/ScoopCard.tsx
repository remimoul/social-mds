"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Hash,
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
import { CampusBadge } from "./ui/CampusBadge";
import { FollowButton } from "./ui/FollowButton";
import { LikeButton } from "./ui/LikeButton";
import { RoleBadge } from "./ui/RoleBadge";
import { ScoopMenu } from "./ui/ScoopMenu";
import { ShareModal } from "./ui/ShareModal";

interface ScoopCardProps {
  scoop: Scoop;
  isDetailView?: boolean;
}

const ViewCounter = ({ count }: { count: number }) => (
  <div className="flex items-center gap-2 text-muted px-3 py-2 rounded-full transition-colors hover:bg-foreground/5 hover:text-foreground border border-transparent hover:border-foreground/10">
    <BarChart3 size={16} />
    <span className="text-[11px] font-black tracking-widest">
      {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
    </span>
  </div>
);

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
  const [comments, setComments] = useState<Comment[]>([]);

  const handleAddComment = () => {
    if (!commentText.trim() || !currentUser) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: currentUser,
      content: commentText,
      createdAt: new Date().toISOString(),
    };
    setComments([newComment, ...comments]);
    setContentText("");
    setScoop((prev) => ({
      ...prev,
      commentsCount: (prev.commentsCount || 0) + 1,
    }));
    showToast("Commentaire ajouté !", "success");
  };

  const handleRepost = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast("Scoop partagé sur ton profil !", "success");
  };

  const renderContent = (text: string) => {
    return text.split(" ").map((word, i) => {
      const key = `word-${i}-${word}`;
      return word.startsWith("#") ? (
        <span key={key} className="text-blue-600 font-black">
          {" "}
          {word}{" "}
        </span>
      ) : (
        <span key={key}>{word} </span>
      );
    });
  };

  const handleCardClick = () => {
    if (!isDetailView) {
      router.push(`/scoop/${scoop.id}`);
    }
  };

  const channel = scoop.channelId
    ? MOCK_CHANNELS.find((c) => c.id === scoop.channelId)
    : null;

  const isOwner = currentUser?.id === scoop.author.id;

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onClick={handleCardClick}
        aria-label={`Scoop de ${scoop.author.displayName}`}
        className={`glass-card p-8 rounded-[2.5rem] shadow-2xl relative overflow-visible group mb-8 border border-foreground/10 ${
          !isDetailView
            ? "cursor-pointer hover:bg-foreground/[0.02] dark:hover:bg-foreground/[0.01] hover:border-foreground/15 transition-[background-color,border-color,transform,box-shadow] duration-200"
            : ""
        }`}
      >
        <div className="flex justify-between items-start mb-6 relative z-10">
          <Link
            href={`/profile/${scoop.author.handle}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-4 group/user"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-800 dark:bg-slate-900 border border-foreground/10 flex items-center justify-center text-sm font-black uppercase text-white shadow-inner shrink-0 group-hover/user:scale-105 transition-transform overflow-hidden relative">
              {scoop.author.avatarUrl ? (
                <Image
                  src={scoop.author.avatarUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              ) : (
                scoop.author.displayName.charAt(0)
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-black text-foreground text-base tracking-tight truncate group-hover/user:text-blue-600 dark:group-hover/user:text-blue-500 transition-colors">
                  {formatUserName(scoop.author.displayName)}
                </h3>
                <RoleBadge role={scoop.author.role} />
              </div>
              <div className="flex items-center gap-2">
                <p className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] truncate">
                  {scoop.author.roleDisplay || scoop.author.role}
                </p>
                {channel && (
                  <>
                    <span className="text-muted/60">•</span>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/5 border border-blue-500/20 text-[9px] font-black text-blue-600 dark:text-blue-500/80 uppercase tracking-widest truncate">
                      <Hash size={10} /> {channel.name}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            {!isOwner && (
              <FollowButton
                size="sm"
                username={scoop.author.displayName}
                initialIsFollowing={false}
              />
            )}
            {scoop.author.campus && (
              <CampusBadge campus={scoop.author.campus} size="sm" />
            )}
            <div className="relative shrink-0 overflow-visible">
              <ScoopMenu
                isOwner={isOwner}
                authorName={scoop.author.displayName}
                onShare={() => setIsShareModalOpen(true)}
              />
            </div>
          </div>
        </div>

        <p className="text-foreground/95 dark:text-foreground font-medium text-lg lg:text-xl leading-relaxed mb-8 relative z-10 px-2">
          &ldquo;{renderContent(scoop.content)}&rdquo;
        </p>

        {scoop.imageUrl && (
          <div className="relative w-full h-80 rounded-[2.5rem] overflow-hidden mb-8 border border-foreground/10 shadow-2xl">
            <Image
              src={scoop.imageUrl}
              alt="Scoop visual"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent dark:from-black/40 dark:via-transparent dark:to-transparent" />
          </div>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-foreground/10 dark:border-foreground/5 relative z-10">
          <div className="flex gap-6 md:gap-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
              className={`flex items-center gap-2.5 transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg ${showComments ? "text-blue-600 dark:text-blue-500 font-black" : "text-muted hover:text-blue-600 dark:hover:text-blue-500"}`}
            >
              <MessageSquare size={20} />
              <span className="text-sm font-black">
                {scoop.commentsCount || 0}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRepost}
              className="flex items-center gap-2.5 text-muted hover:text-green-600 dark:hover:text-green-500 transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
            >
              <Repeat2 size={20} />
              <span className="text-sm font-black">5</span>
            </button>

            <LikeButton
              count={scoop.likesCount || 0}
              initialLiked={scoop.hasLiked}
              onClick={() => {}}
            />
          </div>

          <div className="flex items-center gap-6">
            {(isOwner || currentUser?.role === "ADMIN") &&
              scoop.viewCount !== undefined && (
                <ViewCounter count={scoop.viewCount} />
              )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsShareModalOpen(true);
              }}
              className="text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg p-1"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-6 pt-6 border-t border-foreground/10 dark:border-foreground/5 space-y-6"
            >
              <div className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center text-[10px] font-black border border-foreground/10 shrink-0 text-muted overflow-hidden relative">
                  {currentUser?.avatarUrl ? (
                    <Image
                      src={currentUser.avatarUrl}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  ) : (
                    currentUser?.displayName?.charAt(0) || "U"
                  )}
                </div>
                <div className="relative flex-grow min-w-0">
                  <label
                    htmlFor={`scoop-comment-${scoop.id}`}
                    className="sr-only"
                  >
                    Répondre au scoop
                  </label>
                  <input
                    id={`scoop-comment-${scoop.id}`}
                    type="text"
                    value={commentText}
                    onChange={(e) => setContentText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                    placeholder="Répondre au scoop..."
                    className="w-full glass-input rounded-full px-5 py-2.5 text-xs pr-12 text-foreground placeholder:text-muted"
                  />
                  <button
                    type="button"
                    onClick={handleAddComment}
                    aria-label="Envoyer le commentaire"
                    className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 ${commentText.trim() ? "bg-blue-500 text-white" : "text-muted hover:text-foreground"}`}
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
                    <div className="w-7 h-7 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center text-[9px] font-black text-muted shrink-0 uppercase overflow-hidden relative">
                      {c.author.avatarUrl ? (
                        <Image
                          src={c.author.avatarUrl}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      ) : (
                        c.author.displayName[0]
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-foreground/60">
                        {c.author.displayName} •{" "}
                        {c.author.roleDisplay || c.author.role}{" "}
                        <span className="text-muted ml-2 font-bold uppercase tracking-tighter">
                          {formatRelativeDate(c.createdAt)}
                        </span>
                      </p>
                      <p className="text-xs text-foreground/90 dark:text-foreground/80 leading-relaxed">
                        {c.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        scoopUrl={`${typeof window !== "undefined" ? window.location.origin : ""}/scoop/${scoop.id}`}
      />
    </>
  );
};
