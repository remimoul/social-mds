"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { MOCK_EVENTS } from "@/lib/mockData";

export default function EventsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Tous");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const categories = ["Tous", "GALA", "BDE", "CONFERENCE", "SPORTS"];
  const filteredEvents = MOCK_EVENTS.filter(
    (e) => activeFilter === "Tous" || e.category === activeFilter,
  );

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Événements"
        subtitle="Vie étudiante & Campus"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              {MOCK_EVENTS.length} Programmés
            </span>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((cat) => {
            const count = cat === "Tous" 
              ? MOCK_EVENTS.length 
              : MOCK_EVENTS.filter(e => e.category === cat).length;
            
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                  activeFilter === cat
                    ? "bg-white text-black shadow-xl scale-105"
                    : "glass-card border-white/5 text-white/30 hover:text-white"
                }`}
              >
                {cat}
                <span className={`opacity-40 text-[8px] ${activeFilter === cat ? "text-blue-600" : ""}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </PageHeader>

      <div className="px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {isLoading
          ? [1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="glass-card rounded-[2.5rem] border-white/10 overflow-hidden h-[400px] animate-pulse bg-white/5"
              />
            ))
          : filteredEvents.map((event) => (
              <Link
                key={event.id}
                href={`/event/${event.id}`}
                className="glass-card group rounded-[2.5rem] border-white/10 overflow-hidden hover:scale-[1.02] transition-all cursor-pointer shadow-2xl block"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                  <div className="absolute top-6 right-6">
                    <div className="px-4 py-1.5 rounded-full bg-blue-600/90 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-white shadow-xl">
                      {event.category}
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-6 relative">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-white/40 font-medium italic line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-white/30">
                      <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                        <Calendar size={14} className="text-blue-500" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tighter">
                        {new Date(event.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-white/30">
                      <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                        <MapPin size={14} className="text-purple-500" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tighter truncate">
                        {event.location}
                      </span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#020617] flex items-center justify-center text-[8px] font-black"
                          >
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                      </div>
                      <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">
                        +{event.attendees} inscrits
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all shadow-xl">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
      </div>
    </MainLayout>
  );
}
