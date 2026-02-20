"use client";

import { motion } from "framer-motion";
import { ChevronRight, Search, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { MOCK_CHANNELS } from "@/lib/mockData";

export default function ChannelsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChannels = MOCK_CHANNELS.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Canaux"
        subtitle="Espaces de discussion"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <Badge variant="emerald" pulse>
            {MOCK_CHANNELS.length} Salons Live
          </Badge>
        }
      >
        <div className="relative group max-w-2xl mx-auto">
          <Search
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
            size={20}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Chercher un salon, un projet ou un campus..."
            className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-white outline-none shadow-2xl border-white/5 bg-white/[0.02] focus:bg-white/[0.05] transition-all"
          />
        </div>
      </PageHeader>

      <div className="flex flex-col gap-4 px-6 py-12 max-w-4xl mx-auto">
        {filteredChannels.map((channel) => (
          <Link
            key={channel.id}
            href={`/channel/${channel.id}`}
            className="glass-card group rounded-3xl border-white/10 p-1 hover:bg-white/[0.03] transition-all duration-500 shadow-xl block relative overflow-hidden"
          >
            {/* Background Accent Gradient (Subtle) */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${channel.bannerColor} opacity-60`} />
            
            <div className="flex items-center gap-6 p-5">
              {/* Channel Icon */}
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500 shadow-inner shrink-0">
                {channel.icon}
              </div>

              {/* Channel Info */}
              <div className="flex-grow min-w-0 space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg lg:text-xl font-black uppercase tracking-tight text-white group-hover:text-blue-400 transition-colors truncate">
                    {channel.name}
                  </h3>
                  <Badge variant="blue" size="xs">
                    {channel.activeUsers} actifs
                  </Badge>
                </div>
                <p className="text-sm text-white/30 font-medium italic truncate pr-8">
                  {channel.description}
                </p>
              </div>

              {/* Action */}
              <div className="shrink-0 flex items-center gap-4">
                <div className="hidden sm:flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#020617] flex items-center justify-center text-[8px] font-black text-white/20">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:bg-white group-hover:text-black transition-all shadow-xl">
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
