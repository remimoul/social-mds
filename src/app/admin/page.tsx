"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  MapPin,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";

// --- Components ---

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="glass-card p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
    <div className="flex justify-between items-start relative z-10">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-white/5 text-white/40">
            <Icon size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
            {title}
          </span>
        </div>
        <p className="text-4xl font-black text-white">{value}</p>
        <div
          className={`flex items-center gap-1 text-[10px] font-bold ${trend === "up" ? "text-green-400" : "text-red-400"}`}
        >
          {trend === "up" ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          <span>{change} depuis hier</span>
        </div>
      </div>
    </div>
    <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={120} />
    </div>
  </div>
);

const ActivityChart = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border-white/10 shadow-2xl col-span-1 lg:col-span-2">
    <div className="flex items-center justify-between mb-10">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-blue-400" size={20} />
        <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white">
          Activité du Campus
        </h3>
      </div>
      <div className="flex gap-4">
        {["7j", "30j", "All"].map((t) => (
          <button
            key={t}
            className="text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
    {/* Simplified Visual Chart */}
    <div className="h-64 flex items-end gap-2 px-4">
      {[40, 70, 45, 90, 65, 80, 50, 100, 85, 60, 75, 95].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 1, delay: i * 0.05 }}
          className="flex-grow bg-gradient-to-t from-blue-600/20 to-blue-500/60 rounded-t-lg relative group"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {h * 12} posts
          </div>
        </motion.div>
      ))}
    </div>
    <div className="mt-6 flex justify-between px-4 text-[9px] font-black text-white/20 uppercase tracking-widest">
      <span>Lun</span>
      <span>Mer</span>
      <span>Ven</span>
      <span>Dim</span>
    </div>
  </div>
);

const CampusRanking = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border-white/10 shadow-2xl">
    <div className="flex items-center gap-3 mb-10">
      <MapPin className="text-purple-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white">
        Engagement Campus
      </h3>
    </div>
    <div className="space-y-8">
      {[
        { name: "Paris", score: 92, color: "bg-blue-500" },
        { name: "Lyon", score: 78, color: "bg-purple-500" },
        { name: "Nantes", score: 65, color: "bg-pink-500" },
        { name: "Bordeaux", score: 45, color: "bg-cyan-500" },
      ].map((campus) => (
        <div key={campus.name} className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-white/60">{campus.name}</span>
            <span className="text-white">{campus.score}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${campus.score}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-full ${campus.color} shadow-[0_0_15px_rgba(59,130,246,0.5)]`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProgramRanking = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border-white/10 shadow-2xl">
    <div className="flex items-center gap-3 mb-10">
      <BarChart3 className="text-pink-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white">
        Top Filières
      </h3>
    </div>
    <div className="space-y-8">
      {[
        { name: "Web Design", score: 88, color: "bg-pink-500" },
        { name: "Développement", score: 82, color: "bg-blue-500" },
        { name: "Digital Marketing", score: 74, color: "bg-amber-500" },
        { name: "E-Commerce", score: 56, color: "bg-green-500" },
      ].map((prog) => (
        <div key={prog.name} className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <span className="text-white/60">{prog.name}</span>
            <span className="text-white">{prog.score}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${prog.score}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-full ${prog.color} shadow-[0_0_15px_rgba(236,72,153,0.5)]`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AIInsights = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border-white/10 shadow-2xl col-span-1 lg:col-span-3 mt-12 bg-gradient-to-br from-white/[0.03] to-transparent">
    <div className="flex items-center gap-3 mb-8">
      <Sparkles className="text-amber-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white">
        AI Insights
      </h3>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      <div className="space-y-3">
        <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
          Tendance active
        </p>
        <p className="text-sm text-white font-medium leading-relaxed italic">
          &ldquo;L&apos;activité à Paris est en hausse de 12% le lundi matin.
          Organiser un événement BDE à 10h pourrait maximiser
          l&apos;engagement.&rdquo;
        </p>
      </div>
      <div className="space-y-3 border-x border-white/5 px-8">
        <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest">
          Point de vigilance
        </p>
        <p className="text-sm text-white font-medium leading-relaxed italic">
          &ldquo;Augmentation des termes de fatigue scolaire sur Lyon. Pensez à
          relayer les ressources bien-être de l&apos;école.&rdquo;
        </p>
      </div>
      <div className="space-y-3">
        <p className="text-[10px] font-black text-green-400 uppercase tracking-widest">
          Opportunité
        </p>
        <p className="text-sm text-white font-medium leading-relaxed italic">
          &ldquo;Le hashtag #Jobs est très utilisé à Nantes mais peu de réponses
          sont postées. Les intervenants devraient être sollicités.&rdquo;
        </p>
      </div>
    </div>
  </div>
);

// --- Main Page ---

export default function AdminPage() {
  const [timeRange, setTimeRange] = useState("7j");
  const ranges = [
    { id: "24h", label: "Dernières 24h" },
    { id: "7j", label: "7 derniers jours" },
    { id: "30j", label: "30 derniers jours" },
  ];

  return (
    <div className="pl-40 pr-12 pb-20 pt-24">
      <header className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
            Dashboard <br />
            <span className="font-light text-white/40">Analytics.</span>
          </h1>
          <p className="text-white/40 font-medium italic">
            Vision globale de la communauté MDS en temps réel.
          </p>
        </div>

        {/* Global Time Filter */}
        <div className="flex items-center gap-2 p-1.5 rounded-full glass-card border-white/5 bg-white/5 max-w-fit">
          {ranges.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                timeRange === range.id
                  ? "bg-white text-black shadow-xl scale-105"
                  : "text-white/30 hover:text-white"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </header>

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
