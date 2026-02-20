"use client";

import { Calendar, ChevronRight, MapPin, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { MOCK_EVENTS } from "@/lib/mockData";

type TimeFilterValue = "all" | "upcoming" | "past";

const TIME_OPTIONS: { id: TimeFilterValue; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "upcoming", label: "À venir" },
  { id: "past", label: "Passés" },
];

const CATEGORIES = ["Tous", "GALA", "BDE", "CONFERENCE", "SPORTS"] as const;

function todayStart() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function parseFilters(searchParams: ReturnType<typeof useSearchParams>): {
  time: TimeFilterValue;
  category: string;
} {
  const time = searchParams.get("time");
  const category = searchParams.get("cat") ?? searchParams.get("category");
  return {
    time:
      time === "upcoming" || time === "past" ? time : "all",
    category:
      category && CATEGORIES.includes(category as (typeof CATEGORIES)[number])
        ? category
        : "Tous",
  };
}

export default function EventsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  const { time: timeFilter, category: categoryFilter } = useMemo(
    () => parseFilters(searchParams),
    [searchParams],
  );

  const setFilters = useCallback(
    (updates: { time?: TimeFilterValue; category?: string }) => {
      const params = new URLSearchParams(searchParams.toString());
      if (updates.time !== undefined) {
        if (updates.time === "all") params.delete("time");
        else params.set("time", updates.time);
      }
      if (updates.category !== undefined) {
        if (updates.category === "Tous") params.delete("cat");
        else params.set("cat", updates.category);
      }
      const q = params.toString();
      router.replace(q ? `/events?${q}` : "/events", { scroll: false });
    },
    [router, searchParams],
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const now = useMemo(() => todayStart(), []);

  const { byTime, filteredEvents, counts } = useMemo(() => {
    const byTime = MOCK_EVENTS.filter((e) => {
      const t = new Date(e.date).getTime();
      if (timeFilter === "upcoming") return t >= now;
      if (timeFilter === "past") return t < now;
      return true;
    });
    const filteredEvents = byTime.filter(
      (e) => categoryFilter === "Tous" || e.category === categoryFilter,
    );
    const upcomingCount = MOCK_EVENTS.filter(
      (e) => new Date(e.date).getTime() >= now,
    ).length;
    const pastCount = MOCK_EVENTS.filter(
      (e) => new Date(e.date).getTime() < now,
    ).length;
    const timeCounts = {
      all: MOCK_EVENTS.length,
      upcoming: upcomingCount,
      past: pastCount,
    };
    const categoryCounts: Record<(typeof CATEGORIES)[number], number> = {
      Tous: byTime.length,
      GALA: byTime.filter((e) => e.category === "GALA").length,
      BDE: byTime.filter((e) => e.category === "BDE").length,
      CONFERENCE: byTime.filter((e) => e.category === "CONFERENCE").length,
      SPORTS: byTime.filter((e) => e.category === "SPORTS").length,
    };
    return {
      byTime,
      filteredEvents,
      counts: { time: timeCounts, category: categoryCounts },
    };
  }, [timeFilter, categoryFilter, now]);

  const hasActiveFilters =
    timeFilter !== "all" || categoryFilter !== "Tous";

  const resetFilters = useCallback(() => {
    setFilters({ time: "all", category: "Tous" });
  }, [setFilters]);

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Événements"
        subtitle="Vie étudiante & Campus"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <Badge variant="blue" pulse>
            {filteredEvents.length}{" "}
            {filteredEvents.length === 1 ? "résultat" : "résultats"}
          </Badge>
        }
      />

      {/* Barre de filtres */}
      <div
        className="px-6 sm:px-8 py-4 bg-muted/40 dark:bg-muted/20 border-b border-foreground/5"
        role="group"
        aria-label="Filtres des événements"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2" role="group" aria-label="Période">
              <span className="text-xs font-medium text-muted shrink-0">Période</span>
              <span className="inline-flex p-0.5 rounded-lg bg-foreground/5 border border-foreground/10">
                {TIME_OPTIONS.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilters({ time: id })}
                    aria-pressed={timeFilter === id}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      timeFilter === id
                        ? "bg-foreground text-background shadow-sm"
                        : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                    }`}
                  >
                    {label}
                    <span className="ml-1 opacity-80">({counts.time[id]})</span>
                  </button>
                ))}
              </span>
            </div>
            <div className="flex items-center gap-2 min-w-0" role="group" aria-label="Catégorie">
              <span className="text-xs font-medium text-muted shrink-0">Catégorie</span>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilters({ category: cat })}
                    aria-pressed={categoryFilter === cat}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      categoryFilter === cat
                        ? "bg-foreground text-background"
                        : "bg-foreground/5 text-foreground/80 hover:bg-foreground/10 hover:text-foreground border border-transparent"
                    }`}
                  >
                    {cat}
                    <span className="ml-0.5 opacity-70">({counts.category[cat]})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="sm:ml-auto flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground transition-colors shrink-0"
              aria-label="Réinitialiser les filtres"
            >
              <RotateCcw size={14} />
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      <div className="px-6 py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="glass-card rounded-[2.5rem] border border-foreground/10 overflow-hidden h-[400px] animate-pulse bg-foreground/5"
              />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="rounded-[2rem] border border-foreground/10 glass-card p-12 text-center">
            <p className="text-foreground/80 font-medium mb-2">
              Aucun événement ne correspond à ces filtres.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-foreground text-background hover:opacity-90 transition-opacity"
            >
              <RotateCcw size={16} />
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredEvents.map((event) => (
              <Link
                key={event.id}
                href={`/event/${event.id}`}
                className="glass-card group rounded-[2.5rem] border border-foreground/10 overflow-hidden hover:scale-[1.02] hover:border-foreground/15 transition-all duration-200 cursor-pointer shadow-2xl block"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent dark:from-[#020617]/90" />
                  <div className="absolute top-6 right-6">
                    <div className="px-4 py-1.5 rounded-full bg-blue-600/90 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-white shadow-xl">
                      {event.category}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 relative bg-transparent">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black uppercase tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors line-clamp-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-foreground/80 leading-snug line-clamp-2">
                      {event.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2.5 text-foreground/90">
                      <div className="w-7 h-7 rounded-lg bg-foreground/10 border border-foreground/15 flex items-center justify-center shrink-0">
                        <Calendar size={12} className="text-blue-500" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tight text-foreground/90">
                        {new Date(event.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-foreground/90">
                      <div className="w-7 h-7 rounded-lg bg-foreground/10 border border-foreground/15 flex items-center justify-center shrink-0">
                        <MapPin size={12} className="text-purple-500" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tight text-foreground/90 truncate">
                        {event.location}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-foreground/15 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-6 h-6 rounded-full bg-slate-600 dark:bg-slate-700 border-2 border-background flex items-center justify-center text-[8px] font-black text-white"
                          >
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                      </div>
                      <span className="text-[9px] font-black text-foreground/80 uppercase tracking-widest">
                        +{event.attendees} inscrits
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-110 transition-all shadow-md">
                      <ChevronRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
