"use client";

import { motion } from "framer-motion";
import type { User } from "@/types";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { BadgeList } from "./BadgeList";
import { MapPin, Calendar, Link as LinkIcon, Share2, Edit3, Settings } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import { useToast } from "@/context/ToastContext";
import { formatUserName } from "@/lib/utils";

interface ProfileHeaderProps {
  user: User;
}

export const ProfileHeader = ({ user }: ProfileHeaderProps) => {
  const { user: currentUser } = useAuth();
  const { openEditProfile } = useModal();
  const { showToast } = useToast();
  
  const isOwner = currentUser?.id === user.id || currentUser?.handle === user.handle;

  const handleShare = () => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/profile/${user.handle}` : "";
    navigator.clipboard.writeText(url);
    showToast("Lien du profil copié !", "success");
  };

  return (
    <div className="relative space-y-6">
      {/* Banner Area */}
      <div className="relative h-52 w-full overflow-hidden rounded-[2.5rem] border border-foreground/10 shadow-lg bg-gradient-to-br from-foreground/10 via-foreground/5 to-foreground/10 dark:from-slate-900 dark:via-[#0f172a] dark:to-slate-900">
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.04] dark:opacity-[0.06] mix-blend-overlay" />
        
        <div className="absolute top-5 right-5 flex gap-3">
          <button 
            onClick={handleShare}
            className="w-9 h-9 rounded-xl border border-foreground/10 bg-background/50 flex items-center justify-center text-muted hover:text-foreground transition-all backdrop-blur-xl hover:bg-foreground/5"
            title="Partager le profil"
          >
            <Share2 size={16} />
          </button>
          {isOwner && (
            <Link 
              href="/settings"
              className="w-9 h-9 rounded-xl border border-foreground/10 bg-background/50 flex items-center justify-center text-muted hover:text-foreground transition-all backdrop-blur-xl hover:bg-foreground/5"
              title="Réglages"
            >
              <Settings size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* Profile Info Card */}
      <div className="relative px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-end -mt-16 lg:-mt-20">
          {/* Avatar - Balanced Size */}
          <motion.div 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative shrink-0"
          >
            <div className="h-32 w-32 lg:h-40 lg:w-40 rounded-[2.5rem] lg:rounded-[3rem] p-1 bg-gradient-to-b from-foreground/10 to-transparent shadow-xl">
              <div className="h-full w-full rounded-[2.3rem] lg:rounded-[2.8rem] border-4 border-background overflow-hidden bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-4xl lg:text-5xl font-black text-white">
                {user.avatar ? (
                  user.avatar.length === 1 ? (
                    user.avatar
                  ) : (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-full w-full object-cover"
                    />
                  )
                ) : (
                  user.name[0]
                )}
              </div>
            </div>
            {isOwner && (
              <button 
                onClick={openEditProfile}
                className="absolute bottom-1 right-1 w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-500 transition-all border-[4px] border-background"
              >
                <Edit3 size={16} />
              </button>
            )}
          </motion.div>

          {/* Name & Title */}
          <div className="flex-grow space-y-4 lg:pb-1 text-center lg:text-left">
            <div className="space-y-1">
              <div className="flex flex-col lg:flex-row items-center gap-3 lg:gap-4">
                <h1 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter uppercase leading-none">
                  {formatUserName(user.name)}
                </h1>
                <RoleBadge role={user.type} />
              </div>
              <p className="text-blue-500 dark:text-blue-400 font-black uppercase tracking-[0.3em] text-[10px] lg:text-xs">
                @{user.handle}
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 text-[9px] font-black uppercase tracking-widest text-muted">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-foreground/5 border border-foreground/10 backdrop-blur-2xl">
                <MapPin size={12} className="text-blue-500" />
                <span>MDS {user.campus}</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-foreground/5 border border-foreground/10 backdrop-blur-2xl">
                <Calendar size={12} className="text-purple-500" />
                <span>Promo 2026</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 backdrop-blur-2xl">
                <LinkIcon size={12} />
                <a href="#" className="hover:underline">Portfolio</a>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 px-6 py-4 rounded-[1.5rem] border border-foreground/10 bg-foreground/[0.02] backdrop-blur-3xl shadow-lg dark:shadow-xl shrink-0">
            {[
              { label: "Scoops", val: "24", href: "#scoops" },
              { label: "Followers", val: "1.2k", href: "#followers" },
              { label: "Following", val: "482", href: "#following" }
            ].map((stat, i) => (
              <Link key={i} href={stat.href} className="text-center hover:opacity-80 transition-opacity">
                <p className="text-lg font-black text-foreground leading-none tracking-tight">{stat.val}</p>
                <p className="text-[7px] font-black uppercase tracking-widest text-muted mt-1">{stat.label}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bio Section - Integrated & Subtle */}
        {user.bio && (
          <div className="mt-8 max-w-2xl relative mx-auto lg:mx-0">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue-600/20 rounded-full hidden lg:block" />
            <p className="text-base lg:text-lg font-medium italic text-foreground/80 leading-relaxed lg:pl-4 text-center lg:text-left">
              &ldquo;{user.bio}&rdquo;
            </p>
          </div>
        )}

        {user.badges && (
          <div className="mt-8">
            <BadgeList badges={user.badges} />
          </div>
        )}
      </div>
    </div>
  );
};
