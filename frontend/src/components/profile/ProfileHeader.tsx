"use client";

import { Edit3, Link as LinkIcon, MapPin, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import type { User } from "@/types";
import { BadgeList } from "./BadgeList";

interface ProfileHeaderProps {
  user: User;
  openEditProfile?: () => void;
}

export const ProfileHeader = ({
  user,
  openEditProfile,
}: ProfileHeaderProps) => {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const isOwner = currentUser?.id === user.id;

  const handleShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    navigator.clipboard.writeText(url);
    showToast("Lien du profil copié !", "success");
  };

  const profileStats = [
    { label: "Scoops", val: user.viewCount > 10 ? "12" : "0", href: "#posts" },
    { label: "Followers", val: "1.2k", href: "#followers" },
    { label: "Following", val: "482", href: "#following" },
  ];

  return (
    <div className="relative">
      {/* Banner */}
      <div className="h-48 sm:h-64 w-full bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-purple-600/20 border-b border-foreground/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

        <div className="absolute top-5 right-5 flex gap-3">
          <button
            type="button"
            onClick={handleShare}
            className="w-9 h-9 rounded-xl border border-foreground/10 bg-background/50 flex items-center justify-center text-muted hover:text-foreground transition-all backdrop-blur-xl hover:bg-foreground/5"
            title="Partager le profil"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Profile Info Overlay */}
      <div className="px-8 -mt-20 sm:-mt-24 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 sm:gap-8 text-center md:text-left">
          <div className="relative group">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[2.5rem] sm:rounded-[3.5rem] bg-slate-800 dark:bg-slate-900 border-[6px] border-background shadow-2xl flex items-center justify-center text-4xl sm:text-5xl font-black text-white overflow-hidden relative">
              {user.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.displayName}
                  fill
                  className="h-full w-full object-cover"
                />
              ) : (
                user.displayName[0]
              )}
            </div>
            {isOwner && openEditProfile && (
              <button
                type="button"
                onClick={openEditProfile}
                className="absolute bottom-1 right-1 w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-500 transition-all border-[4px] border-background"
                aria-label="Modifier le profil"
              >
                <Edit3 size={16} />
              </button>
            )}
          </div>

          <div className="pb-2 space-y-3">
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-foreground leading-none">
                {user.displayName}
              </h1>
              <p className="text-[10px] sm:text-xs font-black text-muted uppercase tracking-[0.3em]">
                {user.handle
                  ? user.handle.startsWith("@")
                    ? user.handle
                    : `@${user.handle}`
                  : `@${user.displayName.toLowerCase().replace(" ", "_")}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-muted">
              {user.campus && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/5 border border-foreground/10">
                  <MapPin size={12} className="text-blue-500" />
                  <span className="text-[9px] font-black uppercase tracking-widest">
                    {user.campus}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/5 border border-foreground/10">
                <LinkIcon size={12} className="text-purple-500" />
                <span className="text-[9px] font-black uppercase tracking-widest">
                  Portfolio
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 sm:gap-12 pb-4 px-8 py-4 rounded-[2rem] glass-card border border-foreground/10 bg-foreground/[0.02]">
          {profileStats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="text-center hover:opacity-80 transition-opacity"
            >
              <p className="text-xl sm:text-2xl font-black text-foreground leading-none mb-1">
                {stat.val}
              </p>
              <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-muted">
                {stat.label}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Bio & Badges Section */}
      <div className="mt-12 px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted shrink-0">
              À propos
            </h2>
            <div className="h-px w-full bg-gradient-to-r from-foreground/10 to-transparent" />
          </div>
          <p className="text-lg sm:text-xl font-medium italic text-foreground/80 leading-relaxed max-w-2xl">
            &ldquo;
            {user.bio || "Pas encore de bio partagée avec la communauté."}
            &rdquo;
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted shrink-0">
              Distinctions
            </h2>
            <div className="h-px w-full bg-gradient-to-r from-foreground/10 to-transparent" />
          </div>
          <BadgeList badges={user.badges || []} />
        </div>
      </div>
    </div>
  );
};
