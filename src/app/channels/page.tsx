"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  Hash,
  LayoutGrid,
  Search,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { MOCK_CHANNELS } from "@/lib/mockData";

export default function ChannelsPage() {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChannels = MOCK_CHANNELS.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
        className={`mx-auto min-h-screen transition-all duration-500 max-w-5xl py-24 px-6 ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="mb-16 space-y-12">
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => router.back()}
                className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
                Canaux <br />
                <span className="font-light text-white/40">de discussion.</span>
              </h1>
            </div>
            <p className="text-white/40 font-medium italic">
              Rejoignez les conversations qui comptent pour vous.
            </p>
          </div>

          <div className="relative group max-w-2xl">
            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Chercher un canal..."
              className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-white outline-none shadow-2xl border-white/5"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredChannels.map((channel) => (
            <Link
              key={channel.id}
              href={`/channel/${channel.id}`}
              className="glass-card group rounded-[2.5rem] border-white/10 overflow-hidden hover:scale-[1.02] transition-all"
            >
              <div
                className={`h-24 bg-gradient-to-r ${channel.bannerColor} opacity-50 group-hover:opacity-80 transition-opacity`}
              />
              <div className="p-8 relative">
                <div className="absolute -top-10 left-8 w-20 h-20 rounded-3xl bg-[#020617] border border-white/10 flex items-center justify-center text-4xl shadow-2xl">
                  {channel.icon}
                </div>
                <div className="mt-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">
                        {channel.name}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] font-black text-white/20 uppercase tracking-widest mt-1">
                        <Users size={12} className="text-blue-500" />{" "}
                        {channel.activeUsers} membres actifs
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                  <p className="text-sm text-white/40 font-medium italic line-clamp-2">
                    {channel.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
