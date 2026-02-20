"use client";

import { motion } from "framer-motion";
import { Badge as BadgeIcon, Calendar, MapPin, Share2 } from "lucide-react";
import { BadgeList } from "./BadgeList";
import { ViewCounter } from "./ViewCounter";

interface User {
  id: string;
  email: string;
  displayName: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
  viewCount: number;
  badges: any[];
  createdAt: string;
}

interface ProfileHeaderProps {
  user: User;
  isOwner: boolean;
}

export const ProfileHeader = ({ user, isOwner }: ProfileHeaderProps) => {
  return (
    <div className="relative">
      {/* Banner */}
      <div className="h-48 w-full bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-purple-900/40 rounded-[40px] border border-white/5 overflow-hidden">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')]" />
      </div>

      {/* Profile Info Container */}
      <div className="px-10 -mt-16 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-end gap-6">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative"
            >
              <div className="w-32 h-32 rounded-[32px] bg-[#02040a] p-1.5 shadow-2xl">
                <div className="w-full h-full rounded-[26px] bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-4xl font-black text-white shadow-inner border border-white/10 overflow-hidden">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.displayName} className="w-full h-full object-cover" />
                  ) : (
                    user.displayName[0]
                  )}
                </div>
              </div>
              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-lg bg-green-500 border-4 border-[#02040a] shadow-lg shadow-green-500/20" />
            </motion.div>

            {/* Identity */}
            <div className="space-y-2 mb-2">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black text-white tracking-tight uppercase">
                  {user.displayName}
                </h1>
                <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                  {user.role.replace("ROLE_", "")}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-white/40 text-xs font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-blue-500" /> MyDigitalSchool
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-blue-500" /> Inscrit en {new Date(user.createdAt).getFullYear()}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons & Counter */}
          <div className="flex items-center gap-3 mb-2">
            <ViewCounter count={user.viewCount} isVisible={isOwner || user.role === 'ROLE_ADMIN'} />
            <button className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 transition-all">
              <Share2 size={18} />
            </button>
            {isOwner && (
              <button className="px-6 py-3.5 rounded-2xl bg-white text-black text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl">
                Modifier le profil
              </button>
            )}
          </div>
        </div>

        {/* Bio & Badges */}
        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-black text-white/20 uppercase tracking-[0.3em]">À propos</h2>
            <p className="text-white/60 leading-relaxed font-medium italic">
              {user.bio || "Aucune bio renseignée."}
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-xs font-black text-white/20 uppercase tracking-[0.3em]">Distinctions</h2>
            <BadgeList badges={user.badges} />
          </div>
        </div>
      </div>
    </div>
  );
};
