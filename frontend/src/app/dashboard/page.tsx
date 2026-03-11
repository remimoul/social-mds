"use client";

import {
  BarChart3,
  Calendar,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ScoopCard } from "@/components/ScoopCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { INITIAL_SCOOPS } from "@/lib/mockData";
import type { Scoop } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<Scoop[]>([]);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setPosts(
        INITIAL_SCOOPS.filter(
          (s) => s.author.id === user?.id || s.author.handle === user?.handle,
        ),
      );
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [user]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("Données actualisées.", "info");
    }, 800);
  };

  const stats = [
    {
      label: "Scoops publiés",
      value: posts.length,
      icon: <Sparkles size={14} className="text-amber-500" />,
    },
    {
      label: "Impressions",
      value: posts.reduce((acc, p) => acc + (p.viewCount || 0), 0),
      icon: <BarChart3 size={14} className="text-blue-500" />,
    },
    {
      label: "Engagement",
      value: `${posts.length > 0 ? "12.4" : "0"}%`,
      icon: <TrendingUp size={14} className="text-emerald-500" />,
    },
    {
      label: "Conversations",
      value: "8",
      icon: <MessageSquare size={14} className="text-purple-500" />,
    },
  ];

  return (
    <MainLayout maxWidth="max-w-6xl">
      <PageHeader
        title="Dashboard"
        subtitle="Analyses & Activité"
        showBackButton={false}
        action={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              className={`p-2.5 rounded-xl glass-card border-foreground/10 text-muted hover:text-foreground transition-all ${isRefreshing ? "animate-spin" : ""}`}
            >
              <RefreshCw size={18} />
            </button>
            <Link href="/feed">
              <Button size="sm" icon={<Plus size={16} />}>
                Nouveau
              </Button>
            </Link>
          </div>
        }
      />

      <div className="px-6 py-10 space-y-12">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-foreground/5">
                  {stat.icon}
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted">
                  {stat.label}
                </p>
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-black text-foreground">
                  {stat.value}
                </p>
                <Badge variant="glass" size="xs" className="text-[8px]">
                  +2.4%
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Activity Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Sparkles className="text-blue-400" size={16} />
                </div>
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                  Mes publications
                </h2>
              </div>
              <div className="relative group">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
                />
                <input
                  type="text"
                  placeholder="Filtrer..."
                  className="bg-foreground/5 border border-foreground/10 rounded-full py-1.5 pl-9 pr-4 text-[10px] font-bold text-foreground outline-none focus:border-foreground/20 w-32 sm:w-48 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-6">
              {isLoading ? (
                <>
                  <ScoopSkeleton />
                  <ScoopSkeleton />
                </>
              ) : posts.length > 0 ? (
                posts.map((post) => <ScoopCard key={post.id} scoop={post} />)
              ) : (
                <div className="glass-card p-20 rounded-[3rem] border border-dashed border-foreground/10 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center text-muted">
                    <Sparkles size={32} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-black uppercase text-foreground">
                      Aucune activité
                    </p>
                    <p className="text-[10px] font-medium text-muted max-w-[200px]">
                      Partage ton premier scoop pour voir tes analyses ici.
                    </p>
                  </div>
                  <Link href="/feed">
                    <Button variant="secondary" size="sm">
                      Créer un scoop
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-8">
            {/* Calendar Widget */}
            <div className="glass-card p-8 rounded-[3rem] border border-foreground/10 bg-foreground/[0.01]">
              <div className="flex items-center gap-3 mb-8">
                <Calendar className="text-purple-500" size={18} />
                <h3 className="text-[10px] font-black uppercase tracking-widest text-muted">
                  Événements à venir
                </h3>
              </div>
              <div className="space-y-6">
                {[
                  {
                    title: "Gala MDS 2026",
                    date: "24 Mars",
                    color: "bg-purple-500",
                  },
                  {
                    title: "Hackathon Web3",
                    date: "02 Avril",
                    color: "bg-blue-500",
                  },
                  {
                    title: "Job Dating",
                    date: "15 Avril",
                    color: "bg-emerald-500",
                  },
                ].map((ev) => (
                  <div key={ev.title} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl glass-card border-foreground/10 flex flex-col items-center justify-center bg-foreground/5 group-hover:bg-foreground/10 transition-colors">
                      <span className="text-[8px] font-black uppercase text-muted">
                        {ev.date.split(" ")[1]}
                      </span>
                      <span className="text-xs font-black text-foreground">
                        {ev.date.split(" ")[0]}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate uppercase tracking-tight">
                        {ev.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${ev.color} opacity-60`}
                        />
                        <span className="text-[8px] font-black text-muted uppercase tracking-widest">
                          Campus Paris
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/events">
                <button
                  type="button"
                  className="w-full mt-8 py-3 rounded-2xl border border-foreground/5 text-[9px] font-black uppercase tracking-widest text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  Voir tout le calendrier
                </button>
              </Link>
            </div>

            {/* AI Insights Placeholder */}
            <div className="glass-card p-8 rounded-[3rem] border border-blue-500/20 bg-blue-500/5 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Sparkles size={120} />
              </div>
              <div className="relative z-10 space-y-4">
                <Badge variant="blue" size="xs">
                  AI Insight
                </Badge>
                <p className="text-sm font-black text-blue-600 dark:text-blue-400 leading-tight uppercase tracking-tight">
                  Tes scoops génèrent 24% d'engagement en plus le mardi matin.
                </p>
                <p className="text-[9px] font-medium text-blue-600/60 dark:text-blue-400/60 leading-relaxed uppercase">
                  Continue de publier régulièrement pour booster ta visibilité
                  sur le campus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
