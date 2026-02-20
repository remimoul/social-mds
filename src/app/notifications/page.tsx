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
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/context/ToastContext";

import { formatRelativeDate } from "@/lib/utils";

type Notification = {
  id: string;
  type: "LIKE" | "COMMENT" | "FOLLOW" | "REPOST" | "SYSTEM";
  user?: { name: string; avatar: string };
  content: string;
  time: string; // Deprecated
  createdAt: string;
  read: boolean;
  scoopId?: string;
};

const MOCK_NOTIFS: Notification[] = [
  {
    id: "1",
    type: "LIKE",
    user: { name: "Sophie Dev", avatar: "S" },
    content: "a aimé votre scoop sur le TP Docker.",
    time: "2m",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    read: false,
    scoopId: "2",
  },
  {
    id: "2",
    type: "COMMENT",
    user: { name: "Marc BDE", avatar: "M" },
    content: "a commenté: 'On s'occupe de la machine à café !'",
    time: "15m",
    createdAt: new Date(Date.now() - 900000).toISOString(),
    read: false,
    scoopId: "1",
  },
  {
    id: "3",
    type: "SYSTEM",
    content: "Votre scoop a été validé par la modération.",
    time: "1h",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    read: true,
    scoopId: "1",
  },
  {
    id: "4",
    type: "FOLLOW",
    user: { name: "Julie Design", avatar: "J" },
    content: "commence à vous suivre.",
    time: "3h",
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    read: true,
  },
  {
    id: "5",
    type: "REPOST",
    user: { name: "Thomas Dev", avatar: "T" },
    content: "a partagé votre scoop.",
    time: "5h",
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

  const deleteNotif = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setNotifs(notifs.filter((n) => n.id !== id));
    showToast("Notification supprimée.", "info");
  };

  const handleMarkAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
    showToast("Toutes les notifications sont marquées comme lues.", "success");
  };

  const handleNotifClick = (scoopId?: string) => {
    if (scoopId) {
      router.push(`/scoop/${scoopId}`);
    }
  };

  return (
    <MainLayout>
      <PageHeader
        title="Notifications"
        subtitle="Alertes Pulse"
        showBackButton={false}
        action={
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
          >
            Tout marquer comme lu
          </button>
        }
      >
        <div className="flex gap-2 p-1 rounded-full glass-card border-white/5 bg-white/5 max-w-fit mx-auto">
          {["Tous", "Likes", "Réponses", "Système"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f
                  ? "bg-white text-black shadow-xl"
                  : "text-white/30 hover:text-white"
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
                className={`glass-card p-6 rounded-[2rem] border-white/5 flex items-center gap-6 group hover:bg-white/[0.02] transition-all ${!n.read ? "bg-white/[0.03] border-white/10" : ""} ${n.scoopId ? "cursor-pointer" : ""}`}
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center shrink-0 relative">
                  {n.user ? (
                    <div className="w-full h-full rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center font-black text-xs">
                      {n.user.avatar}
                    </div>
                  ) : (
                    <ShieldCheck size={20} className="text-amber-500" />
                  )}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#020617] flex items-center justify-center border border-white/5 shadow-xl">
                    {getIcon(n.type)}
                  </div>
                </div>

                <div className="flex-grow space-y-1">
                  <p className="text-sm text-white/90 leading-tight">
                    {n.user && (
                      <span className="font-black mr-1">{n.user.name}</span>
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
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                    {formatRelativeDate(n.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!n.read && (
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => deleteNotif(e, n.id)}
                    aria-label="Supprimer la notification"
                    className="p-2 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-500 transition-all"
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
