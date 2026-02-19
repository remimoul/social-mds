"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  Hash,
  Info,
  MapPin,
  RefreshCw,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { ScoopCard } from "@/components/ScoopCard";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { INITIAL_SCOOPS, MOCK_CHANNELS } from "@/lib/mockData";

export default function ChannelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const channel = MOCK_CHANNELS.find((c) => c.id === id);
  const channelScoops = INITIAL_SCOOPS.filter((s) => s.channelId === id);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (!channel) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-8 gap-6 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">
          Canal introuvable
        </h1>
        <p className="text-white/40 max-w-md italic">
          Ce canal n&apos;existe pas ou a été fermé.
        </p>
        <Link
          href="/channels"
          className="px-8 py-3 rounded-full bg-blue-600 text-white font-black uppercase tracking-widest hover:scale-105 transition-all"
        >
          Voir tous les canaux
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
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 overflow-hidden">
          <div
            className={`h-24 bg-gradient-to-r ${channel.bannerColor} opacity-20`}
          />
          <div className="px-8 py-6 flex items-center gap-6 relative">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all shrink-0"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl shadow-xl shrink-0">
              {channel.icon}
            </div>
            <div className="flex-grow">
              <h1 className="text-xl font-black tracking-tight uppercase">
                {channel.name}
              </h1>
              <div className="flex items-center gap-3">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] line-clamp-1">
                  {channel.description}
                </p>
                <span className="text-white/10">•</span>
                <div className="flex items-center gap-1 text-[10px] font-black text-blue-400/60 uppercase">
                  <Users size={10} /> {channel.activeUsers}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 py-10">
          <div className="space-y-6">
            {isLoading ? (
              <>
                <ScoopSkeleton />
                <ScoopSkeleton />
              </>
            ) : channelScoops.length === 0 ? (
              <div className="py-24 text-center space-y-6 glass-card rounded-[3rem] border-white/5 border-dashed">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <RefreshCw size={24} className="text-white/10" />
                </div>
                <p className="text-white/20 font-black uppercase tracking-[0.3em] text-xs">
                  Aucun scoop dans ce canal pour le moment
                </p>
              </div>
            ) : (
              channelScoops.map((scoop) => (
                <ScoopCard key={scoop.id} scoop={scoop} />
              ))
            )}
          </div>

          <div className="py-16 text-center space-y-4 opacity-30">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
            <p className="text-xs font-black uppercase tracking-[0.6em] text-white">
              Fin de transmission
            </p>
          </div>
        </div>
      </main>

      <RightPanel />
    </div>
  );
}
