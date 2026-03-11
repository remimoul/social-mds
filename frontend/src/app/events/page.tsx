"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronRight, MapPin, Search, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { MOCK_EVENTS } from "@/lib/mockData";

const todayStart = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [period, setPeriod] = useState("À venir");

  const now = useMemo(() => todayStart(), []);

  const { filteredEvents, counts } = useMemo(() => {
    const all = MOCK_EVENTS.filter((e) => {
      const t = new Date(e.date).getTime();
      const matchesSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.location.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "Tous" || e.category === category;

      if (period === "Passés")
        return t < now && matchesSearch && matchesCategory;
      return t >= now && matchesSearch && matchesCategory;
    });

    return {
      filteredEvents: all.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      ),
      counts: {
        upcoming: MOCK_EVENTS.filter((e) => new Date(e.date).getTime() >= now)
          .length,
        past: MOCK_EVENTS.filter((e) => new Date(e.date).getTime() < now)
          .length,
      },
    };
  }, [search, category, period, now]);

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Événements"
        subtitle="votre vie étudiante"
        showBackButton={false}
      >
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-grow max-w-xl group w-full">
              <Search
                className="absolute left-6 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="Chercher un gala, un tournoi, un meetup..."
                className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-foreground outline-none shadow-xl border border-foreground/10 bg-foreground/[0.02]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex bg-foreground/5 p-1.5 rounded-full border border-foreground/10 w-full md:w-auto">
              {["À venir", "Passés"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`flex-1 md:flex-none px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    period === p
                      ? "bg-foreground text-background shadow-lg"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {p} ({p === "À venir" ? counts.upcoming : counts.past})
                </button>
              ))}
            </div>
          </div>

          <fieldset className="flex items-center gap-2 -mt-2">
            <legend className="sr-only">Catégories d'événements</legend>
            {["Tous", "GALA", "BDE", "CONFERENCE", "SPORTS"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                  category === cat
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20 scale-105"
                    : "bg-foreground/5 border border-foreground/10 text-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </fieldset>
        </div>
      </PageHeader>

      <div className="px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group glass-card rounded-[2.5rem] border border-foreground/10 overflow-hidden flex flex-col hover:border-foreground/20 transition-all duration-500 shadow-lg hover:shadow-2xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent dark:from-[#020617]/90" />
                  <div className="absolute top-6 right-6">
                    <Badge
                      variant="glass"
                      size="sm"
                      className="backdrop-blur-xl"
                    >
                      {event.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-blue-500 font-black text-[10px] uppercase tracking-widest">
                      <Calendar size={14} />
                      {new Date(event.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                      })}
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-foreground group-hover:text-blue-500 transition-colors leading-tight">
                      {event.title}
                    </h3>
                    <p className="text-xs text-muted font-medium line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-foreground/5">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-muted">
                        <MapPin size={14} />
                        <span className="text-[10px] font-bold uppercase">
                          {event.location}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted">
                        <Users size={14} />
                        <span className="text-[10px] font-bold uppercase">
                          {event.attendees}
                        </span>
                      </div>
                    </div>
                    <Link href={`/events/${event.id}`}>
                      <button
                        type="button"
                        className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-110 transition-all shadow-lg active:scale-95"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredEvents.length === 0 && (
          <div className="py-32 text-center space-y-6">
            <div className="w-20 h-20 bg-foreground/5 rounded-full flex items-center justify-center mx-auto">
              <Search size={32} className="text-muted" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-black uppercase tracking-widest text-foreground">
                Aucun événement trouvé
              </p>
              <p className="text-[10px] font-medium text-muted uppercase tracking-widest max-w-xs mx-auto">
                Essaie de changer tes filtres ou ta recherche pour trouver ton
                prochain rendez-vous MDS.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("Tous");
              }}
              className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] hover:text-blue-400 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
