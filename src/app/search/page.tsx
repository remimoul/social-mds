"use client";

import { motion } from "framer-motion";
import {
  ChevronLeft,
  Hash,
  MapPin,
  MessageSquare,
  Search as SearchIcon,
  Users,
  X,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { ScoopCard } from "@/components/ScoopCard";
import { ScoopSkeleton, UserSkeleton } from "@/components/ui/Skeleton";
import { INITIAL_SCOOPS } from "@/lib/mockData";
import type { Scoop } from "@/types";

const MOCK_USERS = [
  {
    name: "Julie Design",
    handle: "julie_dsgn",
    avatar: "J",
    role: "B3 Design",
    campus: "Paris",
  },
  {
    name: "Thomas Dev",
    handle: "tom_code",
    avatar: "T",
    role: "M2 Tech",
    campus: "Lyon",
  },
  {
    name: "Emma Marketing",
    handle: "emma_mkt",
    avatar: "E",
    role: "B2 Communication",
    campus: "Bordeaux",
  },
  {
    name: "Lucas Admin",
    handle: "lucas_adm",
    avatar: "L",
    role: "Staff MDS",
    campus: "Paris",
  },
];

const SearchContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState("Tout");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{
    scoops: Scoop[];
    users: typeof MOCK_USERS;
  }>({
    scoops: [],
    users: [],
  });

  const performSearch = useCallback((searchTerm: string) => {
    if (!searchTerm.trim()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const filteredScoops = INITIAL_SCOOPS.filter(
        (s) =>
          s.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.user.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      const filteredUsers = MOCK_USERS.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.handle.toLowerCase().includes(searchTerm.toLowerCase()),
      );

      setResults({ scoops: filteredScoops, users: filteredUsers });
      setIsLoading(false);
    }, 800);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Update URL which will trigger the useEffect
    const params = new URLSearchParams(window.location.search);
    params.set("q", query);
    router.push(`${window.location.pathname}?${params.toString()}`);
  };

  // Trigger search when URL param changes
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      performSearch(initialQuery);
    }
  }, [initialQuery, performSearch]);

  const tabs = ["Tout", "Scoops", "Étudiants", "Tags"];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full"
        />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`mx-auto min-h-screen transition-all duration-500 max-w-4xl ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl px-6 py-8 border-b border-white/5 space-y-8">
          <div className="flex items-center gap-6 max-w-2xl mx-auto w-full">
            <button
              type="button"
              onClick={() => router.back()}
              className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all shrink-0"
            >
              <ChevronLeft size={20} />
            </button>

            <form
              onSubmit={handleFormSubmit}
              className="relative flex-grow group"
            >
              <SearchIcon
                className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
                size={18}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher sur MyDigitalScoop..."
                className="glass-input w-full rounded-full py-4 pl-14 pr-12 text-sm font-medium text-white outline-none shadow-xl border-white/5"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </form>
          </div>

          <div className="flex items-center justify-center gap-2 p-1 rounded-full glass-card border-white/5 bg-white/5 max-w-fit mx-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab
                    ? "bg-white text-black shadow-xl scale-105"
                    : "text-white/30 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>

        <div className="px-6 py-10">
          {isLoading ? (
            <div className="space-y-12">
              <section className="space-y-6">
                <div className="h-4 w-32 bg-white/5 rounded animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <UserSkeleton />
                  <UserSkeleton />
                </div>
              </section>
              <section className="space-y-6">
                <div className="h-4 w-32 bg-white/5 rounded animate-pulse" />
                <div className="space-y-6">
                  <ScoopSkeleton />
                  <ScoopSkeleton />
                </div>
              </section>
            </div>
          ) : results.scoops.length === 0 && results.users.length === 0 ? (
            <div className="text-center py-24 space-y-6">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5">
                <SearchIcon size={32} className="text-white/10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-black uppercase tracking-tight">
                  Aucun résultat
                </h2>
                <p className="text-white/40 italic text-sm">
                  Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Users Results */}
              {(activeTab === "Tout" || activeTab === "Étudiants") &&
                results.users.length > 0 && (
                  <section className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                      <Users className="text-blue-400" size={18} />
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                        Étudiants & Staff
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {results.users.map((user) => (
                        <div
                          key={user.handle}
                          className="glass-card p-6 rounded-3xl border-white/10 flex items-center justify-between group hover:bg-white/[0.02] transition-all cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center font-black text-white shadow-inner border border-white/5">
                              {user.avatar}
                            </div>
                            <div>
                              <p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">
                                {user.name}
                              </p>
                              <div className="flex items-center gap-2">
                                <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">
                                  @{user.handle}
                                </p>
                                <span className="text-[10px] text-white/10">
                                  •
                                </span>
                                <div className="flex items-center gap-1 text-[9px] font-bold text-white/30">
                                  <MapPin
                                    size={10}
                                    className="text-blue-500/50"
                                  />{" "}
                                  {user.campus}
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
                          >
                            Profil
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* Scoops Results */}
              {(activeTab === "Tout" || activeTab === "Scoops") &&
                results.scoops.length > 0 && (
                  <section className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                      <MessageSquare className="text-purple-400" size={18} />
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                        Scoops trouvés
                      </h3>
                    </div>
                    <div className="space-y-6">
                      {results.scoops.map((scoop) => (
                        <ScoopCard key={scoop.id} scoop={scoop} />
                      ))}
                    </div>
                  </section>
                )}

              {/* Tags (Placeholder for now) */}
              {activeTab === "Tags" && (
                <section className="space-y-6 text-center py-12">
                  <Hash
                    className="text-orange-500 mx-auto opacity-20"
                    size={48}
                  />
                  <p className="text-white/20 font-black uppercase tracking-widest text-[10px]">
                    Recherche par tags bientôt disponible
                  </p>
                </section>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#020617] flex items-center justify-center">
          <div className="h-10 w-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
