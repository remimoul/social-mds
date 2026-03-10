"use client";

import { MessageSquare, ShieldAlert, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import { ActivityChart } from "@/components/admin/ActivityChart";
import { AIInsights } from "@/components/admin/AIInsights";
import { CampusRanking } from "@/components/admin/CampusRanking";
import { ProgramRanking } from "@/components/admin/ProgramRanking";
import { StatCard } from "@/components/admin/StatCard";
import { PageHeader } from "@/components/ui/PageHeader";

export default function AdminPage() {
  const [timeRange, setTimeRange] = useState("7j");
  const ranges = [
    { id: "24h", label: "Dernières 24h" },
    { id: "7j", label: "7 derniers jours" },
    { id: "30j", label: "30 derniers jours" },
  ];

  return (
    <div className="space-y-16">
      <PageHeader
        title="Dashboard"
        subtitle="Analytics"
        showBackButton={false}
        titleClassName="text-3xl lg:text-4xl"
        subtitleClassName="text-xs lg:text-sm tracking-[0.3em]"
        action={
          <div className="flex items-center gap-2 p-1.5 rounded-full glass-card border border-foreground/10 bg-foreground/5 max-w-fit">
            {ranges.map((range) => (
              <button
                key={range.id}
                type="button"
                onClick={() => setTimeRange(range.id)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  timeRange === range.id
                    ? "bg-foreground text-background shadow-lg dark:shadow-xl scale-105"
                    : "text-muted hover:text-foreground hover:bg-foreground/5"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard
          title="Scoops Totaux"
          value="2,845"
          change="+12.5%"
          icon={MessageSquare}
          trend="up"
        />
        <StatCard
          title="Utilisateurs Actifs"
          value="1,120"
          change="+5.2%"
          icon={Users}
          trend="up"
        />
        <StatCard
          title="Signalements IA"
          value="42"
          change="-18.1%"
          icon={ShieldAlert}
          trend="up"
        />
        <StatCard
          title="Engagement Moyen"
          value="84%"
          change="+2.4%"
          icon={TrendingUp}
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 mt-12">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <CampusRanking />
        <ProgramRanking />
      </div>

      <AIInsights />
    </div>
  );
}
