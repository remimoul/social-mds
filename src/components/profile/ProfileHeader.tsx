"use client";

import { Calendar, Link as LinkIcon, MapPin } from "lucide-react";
import Image from "next/image";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import type { User } from "@/types";
import { BadgeList } from "./BadgeList";

interface ProfileHeaderProps {
  user: User;
}

export const ProfileHeader = ({ user }: ProfileHeaderProps) => {
  const { user: currentUser } = useAuth();
  const { openEditProfile } = useModal();

  const isOwner =
    currentUser?.id === user.id || currentUser?.handle === user.handle;

  return (
    <div className="relative">
      {/* Banner */}
      <div className="h-48 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl" />

      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="relative flex justify-between items-end -mt-12 mb-4">
          <div className="relative h-32 w-32 rounded-2xl border-4 border-white dark:border-zinc-950 overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-4xl font-bold text-zinc-400">
            {user.avatar ? (
              user.avatar.length === 1 ? (
                user.avatar
              ) : (
                <Image
                  src={user.avatar}
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              )
            ) : (
              user.name[0]
            )}
          </div>
          {isOwner && (
            <button
              type="button"
              onClick={openEditProfile}
              className="px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Éditer le profil
            </button>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {user.name}
            </h1>
            <RoleBadge role={user.type} />
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">
            @{user.handle}
          </p>
        </div>

        {user.bio && (
          <p className="mt-4 text-zinc-700 dark:text-zinc-300 max-w-2xl">
            {user.bio}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-1.5">
            <MapPin size={16} />
            <span>MDS {user.campus}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={16} />
            <span>Inscrit en Septembre 2024</span>
          </div>
          <div className="flex items-center gap-1.5">
            <LinkIcon size={16} />
            <a
              href={`https://mydigitalscoop.fr/${user.handle}`}
              className="text-indigo-500 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              mydigitalscoop.fr/{user.handle}
            </a>
          </div>
        </div>

        {user.badges && <BadgeList badges={user.badges} />}
      </div>
    </div>
  );
};
