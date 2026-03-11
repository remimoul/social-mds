"use client";

import { ChevronLeft, RefreshCw, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ScoopCard } from "@/components/ScoopCard";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { INITIAL_SCOOPS, MOCK_CHANNELS } from "@/lib/mockData";
import type { Scoop } from "@/types";

interface ChannelPageProps {
  params: Promise<{ id: string }>;
}

export default function ChannelPage({ params }: ChannelPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [scoops, setScoops] = useState<Scoop[]>([]);

  const channel = MOCK_CHANNELS.find((c) => c.id === id);

  useEffect(() => {
    if (!channel) {
      router.push("/channels");
      return;
    }

    // Simulate fetching scoops for this channel
    const timer = setTimeout(() => {
      const channelScoops = INITIAL_SCOOPS.filter((s) => s.channelId === id);
      setScoops(channelScoops);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id, channel, router]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  if (!channel) return null;

  return (
    <MainLayout>
      <div className="relative h-48 sm:h-64 overflow-hidden border-b border-foreground/10">
        {/* Banner Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${channel.bannerColor} opacity-20`}
        />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />

        {/* Header Content */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-10 pb-8 sm:pb-10 max-w-5xl mx-auto w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[2rem] glass-card border-foreground/10 flex items-center justify-center text-3xl shadow-2xl">
                {channel.icon}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <Link
                    href="/channels"
                    className="p-1.5 rounded-full hover:bg-foreground/5 text-muted hover:text-foreground transition-all"
                  >
                    <ChevronLeft size={16} />
                  </Link>
                  <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter text-foreground">
                    {channel.name}
                  </h1>
                </div>
                <div className="flex items-center gap-4 text-muted">
                  <div className="flex items-center gap-1.5">
                    <Users size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {channel.activeUsers} actifs
                    </span>
                  </div>
                  <span className="text-foreground/10">•</span>
                  <p className="text-[10px] font-bold uppercase tracking-widest truncate max-w-[200px] sm:max-w-md">
                    {channel.description}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              className={`p-3 rounded-2xl glass-card border-foreground/10 text-muted hover:text-foreground transition-all ${isRefreshing ? "animate-spin" : ""}`}
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-10 py-10 max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px flex-grow bg-gradient-to-r from-transparent to-foreground/10" />
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted">
            Scoops du salon
          </h2>
          <div className="h-px flex-grow bg-gradient-to-l from-transparent to-foreground/10" />
        </div>

        <div className="space-y-8">
          {isLoading ? (
            <>
              <ScoopSkeleton />
              <ScoopSkeleton />
            </>
          ) : scoops.length > 0 ? (
            scoops.map((scoop) => <ScoopCard key={scoop.id} scoop={scoop} />)
          ) : (
            <div className="py-20 text-center space-y-4">
              <p className="text-muted text-sm font-medium">
                Aucun scoop dans ce salon pour le moment.
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
