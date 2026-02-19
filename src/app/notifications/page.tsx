"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Heart,
  MessageSquare,
  Repeat2,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";

type Notification = {
  id: string;
  type: "LIKE" | "COMMENT" | "FOLLOW" | "REPOST" | "SYSTEM";
  user?: { name: string; avatar: string };
  content: string;
  time: string;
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
    read: false,
    scoopId: "2",
  },
  {
    id: "2",
    type: "COMMENT",
    user: { name: "Marc BDE", avatar: "M" },
    content: "a commenté: 'On s'occupe de la machine à café !'",
    time: "15m",
    read: false,
    scoopId: "1",
  },
  {
    id: "3",
    type: "SYSTEM",
    content: "Votre scoop a été validé par la modération.",
    time: "1h",
    read: true,
    scoopId: "1",
  },
  {
    id: "4",
    type: "FOLLOW",
    user: { name: "Julie Design", avatar: "J" },
    content: "commence à vous suivre.",
    time: "3h",
    read: true,
  },
  {
    id: "5",
    type: "REPOST",
    user: { name: "Thomas Dev", avatar: "T" },
    content: "a partagé votre scoop.",
    time: "5h",
    read: true,
    scoopId: "2",
  },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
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
  };

  const handleNotifClick = (scoopId?: string) => {
    if (scoopId) {
      router.push(`/scoop/${scoopId}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full"
        />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`mx-auto min-h-screen transition-all duration-500 max-w-3xl py-24 px-6 ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 shadow-none">
              <Bell size={14} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                Alertes
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
              Notifications.
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setNotifs([])}
            className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
          >
            Tout marquer comme lu
          </button>
        </header>

        <div className="flex gap-2 mb-12 p-1 rounded-full glass-card border-white/5 bg-white/5 max-w-fit">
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

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {notifs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 text-center glass-card rounded-[3rem] border-white/5 border-dashed"
              >
                <CheckCircle2
                  className="mx-auto text-white/10 mb-4"
                  size={48}
                />
                <p className="text-white/20 font-bold uppercase tracking-widest">
                  Aucune notification
                </p>
              </motion.div>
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
                      {n.time} ago
                    </p>
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!n.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                    )}
                    <button
                      type="button"
                      onClick={(e) => deleteNotif(e, n.id)}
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
      </main>
    </div>
  );
}
