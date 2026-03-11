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
      return (
        <ArrowUpRight
          size={12}
          className="text-green-500 dark:text-green-400"
        />
      );
    case "DOWN":
      return (
        <ArrowDownRight size={12} className="text-red-500 dark:text-red-400" />
      );
    default:
      return <Minus size={12} className="text-muted" />;
  }
};

export const TrendingSidebar = () => {
  const router = useRouter();
  const { topics, isLoading } = useTrendingTopics();

  return (
    <div className="glass-card p-6 lg:p-7 rounded-[2.5rem] border border-foreground/10 space-y-6 bg-foreground/[0.02] shadow-lg dark:shadow-xl">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
            <TrendingUp
              className="text-blue-500 dark:text-blue-400"
              size={16}
            />
          </div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground">
            Sujets Brûlants
          </h4>
        </div>
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.4)] dark:shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      </div>

      <div className="space-y-1.5">
        {isLoading ? (
          <div className="space-y-3 animate-pulse px-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-12 bg-foreground/5 rounded-2xl w-full"
              />
            ))}
          </div>
        ) : topics.length === 0 ? (
          <div className="py-10 text-center space-y-4">
            <Zap
              size={32}
              className="text-blue-500/30 dark:text-blue-500/20 mx-auto"
            />
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted px-4">
              En attente des prochains scoops du campus...
            </p>
          </div>
        ) : (
          topics.map((topic, i) => (
            <button
              key={topic.topic}
              type="button"
              onClick={() =>
                router.push(`/search?q=${encodeURIComponent(topic.topic)}`)
              }
              className="flex items-center justify-between w-full p-3.5 rounded-2xl border border-transparent hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 group text-left button-glass shadow-none hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-[10px] font-black text-muted group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors w-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-black uppercase tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                    #{topic.topic}
                  </p>
                  <p className="text-[9px] font-bold text-muted uppercase tracking-widest mt-0.5">
                    {topic.count} scoops cette heure
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-2">
                <div
                  className={`px-2 py-1 rounded-lg text-[8px] font-black flex items-center gap-1 ${
                    topic.trend === "UP"
                      ? "bg-green-500/10 text-green-600 dark:text-green-400"
                      : topic.trend === "DOWN"
                        ? "bg-red-500/10 text-red-600 dark:text-red-400"
                        : "bg-foreground/5 text-muted"
                  }`}
                >
                  <TrendIcon trend={topic.trend} />
                  {topic.trend === "UP"
                    ? "+12%"
                    : topic.trend === "DOWN"
                      ? "-5%"
                      : "STABLE"}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
