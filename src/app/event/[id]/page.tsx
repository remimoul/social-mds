"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Info,
  MapPin,
  Share2,
  ShieldCheck,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { MOCK_EVENTS } from "@/lib/mockData";

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const event = MOCK_EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-8 gap-6 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">
          Événement introuvable
        </h1>
        <p className="text-white/40 max-w-md italic">
          Cet événement a peut-être été annulé ou déplacé.
        </p>
        <Link
          href="/events"
          className="px-8 py-3 rounded-full bg-blue-600 text-white font-black uppercase tracking-widest hover:scale-105 transition-all"
        >
          Retour aux événements
        </Link>
      </div>
    );
  }

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "GALA":
        return <Star size={20} className="text-amber-400" />;
      case "SPORTS":
        return <Trophy size={20} className="text-emerald-400" />;
      case "CONFERENCE":
        return <Info size={20} className="text-blue-400" />;
      default:
        return <ShieldCheck size={20} className="text-purple-400" />;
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
        className={`mx-auto min-h-screen transition-all duration-500 max-w-4xl py-24 px-6 ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="mb-12 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="w-12 h-12 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all shrink-0"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-12 h-12 rounded-full glass-card border-white/10 flex items-center justify-center text-white/20 hover:text-white transition-all">
            <Share2 size={20} />
          </button>
        </header>

        <div className="space-y-12">
          {/* Hero Section */}
          <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl aspect-[21/9]">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="px-4 py-1.5 rounded-full bg-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">
                    {event.category}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-white/10 text-[10px] font-black uppercase">
                    {getCategoryIcon(event.category)}
                  </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                  {event.title}
                </h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-2 space-y-12">
              <section className="space-y-6">
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 flex items-center gap-3">
                  <div className="w-8 h-px bg-white/10" /> À propos de
                  l&apos;événement
                </h2>
                <p className="text-xl font-medium italic text-white/80 leading-relaxed">
                  {event.description}
                </p>
                <p className="text-white/40 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 flex items-center gap-3">
                  <div className="w-8 h-px bg-white/10" /> Localisation
                </h2>
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 flex items-center gap-6 group hover:bg-white/[0.02] transition-all">
                  <div className="w-16 h-16 rounded-3xl bg-purple-600/20 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <MapPin size={32} className="text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight">
                      {event.location}
                    </h3>
                    <p className="text-xs font-bold text-white/20 uppercase tracking-widest mt-1">
                      Campus de Paris - Zone A
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Sidebar / Actions */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-8 sticky top-32 bg-white/5">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-white/60">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <Calendar size={20} className="text-blue-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">
                        Date
                      </span>
                      <span className="text-sm font-black uppercase">
                        {new Date(event.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/60">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <Clock size={20} className="text-blue-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">
                        Heure
                      </span>
                      <span className="text-sm font-black uppercase">
                        20:30 — 02:00
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/60">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <Users size={20} className="text-blue-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">
                        Participants
                      </span>
                      <span className="text-sm font-black uppercase">
                        {event.attendees + (isRegistered ? 1 : 0)} inscrits
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsRegistered(!isRegistered)}
                  className={`w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] transition-all shadow-2xl flex items-center justify-center gap-3 ${
                    isRegistered
                      ? "bg-green-500 text-black hover:bg-red-500 hover:text-white"
                      : "bg-white text-black hover:scale-[1.02]"
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <CheckCircle2 size={18} /> Inscrit
                    </>
                  ) : (
                    "S'inscrire"
                  )}
                </button>

                <p className="text-[9px] text-center text-white/20 font-bold uppercase tracking-widest px-4">
                  En t&apos;inscrivant, tu acceptes le règlement intérieur de
                  l&apos;école Pulse.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <RightPanel />
    </div>
  );
}
