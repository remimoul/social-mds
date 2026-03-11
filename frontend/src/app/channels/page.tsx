"use client";

import { ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { MOCK_CHANNELS } from "@/lib/mockData";

export default function ChannelsPage() {
  const [searchQuery, setSearchSearchQuery] = useState("");

  const filteredChannels = MOCK_CHANNELS.filter(
    (channel) =>
      channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      channel.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <MainLayout>
      <PageHeader
        title="Salons"
        subtitle="Espaces thématiques MDS"
        showBackButton={false}
      />

      <div className="px-6 py-10 max-w-5xl mx-auto space-y-10">
        {/* Search Bar */}
        <div className="relative group max-w-xl mx-auto">
          <Search
            className="absolute left-6 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder="Rechercher un salon..."
            className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-foreground placeholder:text-muted outline-none shadow-lg dark:shadow-xl border border-foreground/10 bg-foreground/[0.02]"
            value={searchQuery}
            onChange={(e) => setSearchSearchQuery(e.target.value)}
          />
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredChannels.map((channel) => (
            <Link
              key={channel.id}
              href={`/channel/${channel.id}`}
              className="group relative glass-card rounded-[2.5rem] border border-foreground/10 overflow-hidden hover:bg-foreground/[0.02] hover:border-foreground/20 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Background Accent Gradient (Subtle) */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${channel.bannerColor} opacity-60`}
              />

              <div className="flex items-center gap-6 p-5">
                {/* Channel Icon */}
                <div className="w-16 h-16 rounded-[1.5rem] glass-card border-foreground/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {channel.icon}
                </div>

                <div className="flex-grow min-w-0 pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-black text-foreground text-base tracking-tight uppercase group-hover:text-blue-500 transition-colors">
                      {channel.name}
                    </h3>
                    <Badge variant="glass" size="xs">
                      {channel.activeUsers}
                    </Badge>
                  </div>
                  <p className="text-[10px] font-bold text-muted uppercase tracking-widest leading-relaxed line-clamp-1">
                    {channel.description}
                  </p>
                </div>

                <div className="w-10 h-10 rounded-full flex items-center justify-center text-muted group-hover:text-foreground group-hover:bg-foreground/5 transition-all">
                  <ChevronRight
                    size={18}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </div>
              </div>

              {/* Members Preview Bar (Bottom) */}
              <div className="px-6 py-3 bg-foreground/[0.02] border-t border-foreground/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#020617] flex items-center justify-center text-[8px] font-black text-white/20"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-muted/60">
                    + {channel.activeUsers - 3} membres actifs
                  </span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </Link>
          ))}
        </div>

        {filteredChannels.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-sm font-medium">
              Aucun salon ne correspond à votre recherche.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
