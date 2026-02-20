"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type TopicStat, useTrendingTopics } from "@/hooks/useTrendingTopics";

const TrendIcon = ({ trend }: { trend: TopicStat["trend"] }) => {
  switch (trend) {
    case "UP":
      return <ArrowUpRight size={12} className="text-green-400" />;
    case "DOWN":
      return <ArrowDownRight size={12} className="text-red-400" />;
    default:
      return <Minus size={12} className="text-white/20" />;
  }
};

export const TrendingSidebar = () => {
  const router = useRouter();
  const { topics, isLoading } = useTrendingTopics();

  return (
    <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-blue-500" size={18} />
        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">
          Sujets Brûlants
        </h4>
      </div>

      <div className="space-y-2">
        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 bg-white/5 rounded-2xl w-full" />
            ))}
          </div>
        ) : topics.length === 0 ? (
          <div className="py-8 px-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto">
              <Zap size={20} className="text-blue-400 opacity-50" />
            </div>
            <p className="text-sm font-medium text-white/60 italic leading-relaxed">
              C&apos;est le calme avant le scoop... Soyez le premier à faire
              vibrer le campus ! 🚀
            </p>
          </div>
        ) : (
          topics.map((topic) => (
            <button
              type="button"
              key={topic.topic}
              onClick={() =>
                router.push(`/search?q=${encodeURIComponent(topic.topic)}`)
              }
              className="flex items-center justify-between w-full p-3 rounded-2xl hover:bg-white/5 border border-transparent transition-all group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-white/5 text-white/40 flex items-center justify-center text-[9px] font-black group-hover:bg-blue-500 group-hover:text-white transition-all">
                  #
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-tight text-white/40 group-hover:text-white transition-colors">
                    {topic.topic}
                  </p>
                  <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest group-hover:text-white/40">
                    {topic.count} scoops
                  </p>
                </div>
              </div>
              <TrendIcon trend={topic.trend} />
            </button>
          ))
        )}
      </div>
    </div>
  );
};
