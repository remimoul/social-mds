"use client";

import { Calendar, ChevronRight, LayoutGrid, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TrendingSidebar } from "@/components/stats/TrendingSidebar";

export const RightPanel = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <aside className="hidden xl:block fixed right-12 top-10 bottom-10 w-80 z-[150]">
      <div className="flex flex-col gap-6 h-full overflow-y-auto no-scrollbar pb-10">
        <form onSubmit={handleSearch} className="relative group shrink-0 pt-2">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Recherche..."
            className="glass-input w-full rounded-full py-4 pl-14 pr-6 text-sm font-medium text-white outline-none shadow-xl border-white/5"
          />
        </form>

        <TrendingSidebar />

        <div className="glass-card p-6 rounded-[2.5rem] border-white/10 bg-white/5 space-y-4 overflow-hidden shrink-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Calendar className="text-pink-500" size={18} />
              <h2 className="text-[10px] font-black text-white uppercase tracking-widest">
                Événements
              </h2>
            </div>
            <button
              type="button"
              onClick={() => router.push("/events")}
              className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
            >
              Voir tous
            </button>
          </div>
          <button
            type="button"
            onClick={() => router.push("/events")}
            onKeyDown={(e) => e.key === "Enter" && router.push("/events")}
            className="w-full relative aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-white/10 shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000"
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Gala"
              fill
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
            <p className="absolute bottom-4 left-4 text-xs font-black text-white uppercase tracking-tighter">
              Gala Annuel 2026
            </p>
          </button>
        </div>

        <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-6 bg-white/5 shrink-0 mb-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LayoutGrid className="text-blue-400" size={20} />
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
                Top Canaux
              </h4>
            </div>
            <button
              type="button"
              onClick={() => router.push("/channels")}
              className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
            >
              Voir tous
            </button>
          </div>
          <div className="space-y-5">
            {[
              { id: "general", name: "Général", icon: "🌐", active: "2.4k" },
              { id: "bde-mds", name: "BDE MDS", icon: "🎉", active: "1.1k" },
              { id: "jobs", name: "Jobs", icon: "💼", active: "850" },
            ].map((canal) => (
              <button
                key={canal.id}
                type="button"
                onClick={() => router.push(`/channel/${canal.id}`)}
                className="flex items-center justify-between w-full group cursor-pointer text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg group-hover:bg-white/10 transition-colors">
                    {canal.icon}
                  </div>
                  <div>
                    <p className="text-xs font-black text-white">
                      {canal.name}
                    </p>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                      {canal.active} actifs
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={14}
                  className="text-white/20 group-hover:text-white transition-colors"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
