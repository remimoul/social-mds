"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { ScoopCard } from "@/components/ScoopCard";
import { INITIAL_SCOOPS } from "@/lib/mockData";

export default function ScoopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const [isExpanded, setIsExpanded] = useState(false);

  const scoop = INITIAL_SCOOPS.find((s) => s.id === id);

  if (!scoop) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-8 gap-6 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">
          Scoop introuvable
        </h1>
        <p className="text-white/40 max-w-md italic">
          Ce scoop a peut-être été supprimé par son auteur ou par la modération.
        </p>
        <Link
          href="/feed"
          className="px-8 py-3 rounded-full bg-blue-600 text-white font-black uppercase tracking-widest hover:scale-105 transition-all"
        >
          Retour au fil d'actualité
        </Link>
      </div>
    );
  }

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
        className={`mx-auto min-h-screen transition-all duration-500 max-w-[650px] ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl px-8 py-8 border-b border-white/5 flex items-center gap-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight uppercase">
              Détails du Scoop
            </h1>
            <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">
              Fil de discussion
            </p>
          </div>
        </header>

        <div className="px-4 py-10">
          <ScoopCard scoop={scoop} isDetailView={true} />

          <div className="py-16 text-center space-y-4 opacity-30">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
            <p className="text-xs font-black uppercase tracking-[0.6em] text-white">
              Fin de la conversation
            </p>
          </div>
        </div>
      </main>

      <RightPanel />
    </div>
  );
}
