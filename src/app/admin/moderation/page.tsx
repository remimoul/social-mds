"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  Eye,
  ShieldAlert,
  Trash2,
  UserX,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// --- Types ---
type FlaggedPost = {
  id: string;
  author: string;
  role: string;
  content: string;
  reason: string;
  confidence: number;
  time: string;
  campus: string;
};

const MOCK_FLAGGED: FlaggedPost[] = [
  {
    id: "f1",
    author: "Inconnu_99",
    role: "B1 Digital",
    content:
      "Ce TP est une arnaque totale, les profs ne servent à rien et le matos est pourri. MDS c'est nul.",
    reason: "Toxic Content / Toxicity",
    confidence: 0.92,
    time: "12m",
    campus: "Lyon",
  },
  {
    id: "f2",
    author: "SpamBot_42",
    role: "VIP (Extérieur)",
    content:
      "ACHETEZ VOS DIPLOMES ICI !!! LIEN DANS LA BIO !!! #MDS #Diplome #Promo",
    reason: "Spam / Advertising",
    confidence: 0.98,
    time: "45m",
    campus: "Paris",
  },
];

export default function ModerationPage() {
  const [items, setItems] = useState(MOCK_FLAGGED);

  const handleAction = (id: string, _action: string) => {
    setItems(items.filter((item) => item.id !== id));
    // In real app: call API /api/admin/moderation/action
  };

  return (
    <div className="pl-40 pr-12 pb-20 pt-24">
      <header className="mb-16 space-y-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group"
        >
          <ChevronLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">
            Retour au Dashboard
          </span>
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 shadow-none">
            <ShieldAlert size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Urgent
            </span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
            File de <br />
            <span className="font-light text-white/40">modération.</span>
          </h1>
          <p className="text-white/40 font-medium italic">
            {items.length} scoops en attente de décision.
          </p>
        </div>
      </header>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center glass-card rounded-[3rem] border-white/5 border-dashed"
            >
              <CheckCircle2 className="mx-auto text-green-500 mb-4" size={48} />
              <p className="text-white font-bold uppercase tracking-widest">
                Tout est propre !
              </p>
              <p className="text-white/20 text-xs mt-2">
                Aucun scoop signalé pour le moment.
              </p>
            </motion.div>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card p-10 rounded-[3rem] border-white/10 flex flex-col lg:flex-row gap-10 items-center group relative overflow-hidden"
              >
                {/* Danger zone indicator */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-red-500 opacity-50" />

                <div className="flex-grow space-y-6 w-full">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 font-black">
                        {item.author[0]}
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white uppercase tracking-tight">
                          {item.author}
                        </h3>
                        <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">
                          {item.role} • {item.campus}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-red-400 mb-1">
                        <AlertTriangle size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {item.reason}
                        </span>
                      </div>
                      <p className="text-[9px] font-bold text-white/20 uppercase">
                        Confiance IA: {(item.confidence * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  <p className="text-xl font-medium italic text-white/90 leading-relaxed bg-white/5 p-6 rounded-2xl border border-white/5">
                    &ldquo;{item.content}&rdquo;
                  </p>

                  <div className="flex items-center gap-4 text-[9px] font-black text-white/20 uppercase tracking-widest">
                    <span>Signalé il y a {item.time}</span>
                    <span>•</span>
                    <button className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                      <Eye size={12} /> Voir le fil complet
                    </button>
                  </div>
                </div>

                <div className="flex lg:flex-col gap-3 w-full lg:w-48 shrink-0">
                  <button
                    onClick={() => handleAction(item.id, "approve")}
                    className="flex-grow flex items-center justify-center gap-2 py-4 rounded-2xl bg-green-500 text-black font-black text-[10px] uppercase tracking-widest hover:bg-green-400 transition-all shadow-lg shadow-green-500/20"
                  >
                    <CheckCircle2 size={16} /> Approuver
                  </button>
                  <button
                    onClick={() => handleAction(item.id, "reject")}
                    className="flex-grow flex items-center justify-center gap-2 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest hover:bg-red-500/20 hover:text-red-500 hover:border-red-500/30 transition-all"
                  >
                    <Trash2 size={16} /> Supprimer
                  </button>
                  <button
                    onClick={() => handleAction(item.id, "ban")}
                    className="flex-grow flex items-center justify-center gap-2 py-4 rounded-2xl bg-white/5 border border-white/10 text-white/40 font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                  >
                    <UserX size={16} /> Bannir
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
