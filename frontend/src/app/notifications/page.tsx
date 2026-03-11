"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Heart,
  MessageSquare,
  Repeat2,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/context/ToastContext";
import Image from "next/image";

import { formatRelativeDate } from "@/lib/utils";

type Notification = {
  id: string;
  type: "LIKE" | "COMMENT" | "FOLLOW" | "REPOST" | "SYSTEM";
  user?: { displayName: string; avatarUrl: string };
  content: string;
  createdAt: string;
  read: boolean;
  scoopId?: string;
};

const MOCK_NOTIFS: Notification[] = [
  {
    id: "1",
    type: "LIKE",
    user: { displayName: "Sophie BERTRAND", avatarUrl: "https://ui-avatars.com/api/?name=Sophie+Bertrand" },
    content: "a aimé votre scoop sur le TP Docker.",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    read: false,
    scoopId: "2",
  },
  {
    id: "2",
    type: "COMMENT",
    user: { displayName: "Marc DUPONT", avatarUrl: "https://ui-avatars.com/api/?name=Marc+Dupont" },
    content: "a commenté: 'On s'occupe de la machine à café !'",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    read: false,
    scoopId: "1",
  },
  {
    id: "3",
    type: "SYSTEM",
    content: "Votre scoop a été validé par la modération.",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    read: true,
    scoopId: "1",
  },
  {
    id: "4",
    type: "FOLLOW",
    user: { displayName: "Julie DESIGN", avatarUrl: "https://ui-avatars.com/api/?name=Julie+Design" },
    content: "commence à vous suivre.",
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    read: true,
  },
  {
    id: "5",
    type: "REPOST",
    user: { displayName: "Thomas DEV", avatarUrl: "https://ui-avatars.com/api/?name=Thomas+Dev" },
    content: "a partagé votre scoop.",
    createdAt: new Date(Date.now() - 18000000).toISOString(),
    read: true,
    scoopId: "2",
  },
];

export default function NotificationsPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [notifs, setNotifs] = useState(MOCK_NOTIFS);
  const [filter, setFilter] = useState("Tous");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "LIKE":
        return <Heart size={16} className="text-pink-500" />;
      case "COMMENT":
        return <MessageSquare size={16} className="text-blue-400" />;
      case "FOLLOW":
        return <UserPlus size={16} className="text-purple-400" />;
      case "REPOST":
        return <Repeat2 size={16} className="text-green-400" />;
      case "SYSTEM":
        return <ShieldCheck size={16} className="text-amber-400" />;
    }
  };

  const openDeleteConfirm = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeleteConfirmId(id);
  };

  const confirmDeleteNotif = () => {
    if (!deleteConfirmId) return;
    setNotifs((prev) => prev.filter((n) => n.id !== deleteConfirmId));
    setDeleteConfirmId(null);
    showToast("Notification supprimée.", "info");
  };

  const handleMarkAllRead = () => {
    setNotifs(notifs.map((n) => ({ ...n, read: true })));
    showToast("Toutes les notifications sont marquées comme lues.", "success");
  };

  const handleNotifClick = (scoopId?: string) => {
    if (scoopId) {
      router.push(`/scoop/${scoopId}`);
    }
  };

  return (
    <MainLayout>
      <ConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={confirmDeleteNotif}
        title="Supprimer cette notification ?"
        description="Elle sera retirée définitivement de ta liste."
        confirmText="Supprimer"
        variant="danger"
      />
      <PageHeader
        title="Notifications"
        subtitle="Alertes Pulse"
        showBackButton={false}
        action={
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-[9px] font-black uppercase tracking-widest text-muted hover:text-foreground transition-colors"
          >
            Tout marquer comme lu
          </button>
        }
      >
        <div className="flex gap-2 p-1 rounded-full glass-card border border-foreground/10 bg-foreground/5 max-w-fit mx-auto">
          {["Tous", "Likes", "Réponses", "Système"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f
                  ? "bg-foreground text-background shadow-lg dark:shadow-xl"
                  : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="px-4 py-10 space-y-4">
        <AnimatePresence mode="popLayout">
          {notifs.length === 0 ? (
            <EmptyState
              icon={Bell}
              title="Silence radio"
              description="Aucune nouvelle alerte pour le moment. Reste à l'affût des derniers scoops !"
            />
          ) : (
            notifs.map((n) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => handleNotifClick(n.scoopId)}
                className={`glass-card p-6 rounded-[2rem] border border-foreground/10 flex items-center gap-6 group hover:bg-foreground/[0.02] transition-all ${!n.read ? "bg-foreground/[0.03] border-foreground/15" : ""} ${n.scoopId ? "cursor-pointer" : ""}`}
              >
                <div className="w-12 h-12 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center shrink-0 relative">
                  {n.user ? (
                    <div className="w-full h-full rounded-full bg-gradient-to-tr from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center font-black text-xs text-white overflow-hidden relative">
                      {n.user.avatarUrl ? (
                        <Image src={n.user.avatarUrl} alt={n.user.displayName} fill className="object-cover" />
                      ) : (
                        n.user.displayName[0]
                      )}
                    </div>
                  ) : (
                    <ShieldCheck size={20} className="text-amber-500" />
                  )}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-background flex items-center justify-center border border-foreground/10 shadow-lg">
                    {getIcon(n.type)}
                  </div>
                </div>

                <div className="flex-grow space-y-1">
                  <p className="text-sm text-foreground/90 leading-tight">
                    {n.user && (
                      <span className="font-black mr-1">{n.user.displayName}</span>
                    )}
                    <span
                      className={
                        n.user
                          ? "font-medium"
                          : "font-black uppercase text-[10px] tracking-widest text-amber-500"
                      }
                    >
                      {n.content}
                    </span>
                  </p>
                  <p className="text-[10px] font-black text-muted uppercase tracking-widest">
                    {formatRelativeDate(n.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!n.read && (
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => openDeleteConfirm(e, n.id)}
                    aria-label="Supprimer la notification"
                    className="p-2 rounded-lg hover:bg-red-500/10 text-muted hover:text-red-500 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
