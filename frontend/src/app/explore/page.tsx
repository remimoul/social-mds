"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Flame, Hash, Search, Users, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { FollowButton } from "@/components/ui/FollowButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton, UserSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/context/ToastContext";

const TOP_SCOOPS = [
  {
    id: "1",
    author: "Marc BDE",
    content: "Le line-up du Gala est enfin là ! 🎧🔥 #MDSGala",
    likes: 245,
    category: "Events",
  },
  {
    id: "2",
    author: "Sophie Dev",
    content:
      "Nouveau repo avec tous les corrigés du semestre ! Lien dans ma bio 💻📝 #OpenSource",
    likes: 189,
    category: "Tech",
  },
  {
    id: "3",
    author: "Lucie K.",
    content:
      "Qui a vu le nouveau set de design dans le hall ? C'est sublime 🎨✨",
    likes: 156,
    category: "Design",
  },
];

const SUGGESTED_PEOPLE = [
  {
    name: "Julie Design",
    handle: "julie_dsgn",
    avatar: "J",
    role: "B3 Design",
  },
  { name: "Thomas Dev", handle: "tom_code", avatar: "T", role: "M2 Tech" },
  {
    name: "Emma Marketing",
    handle: "emma_mkt",
    avatar: "E",
    role: "B2 Communication",
  },
];

const MORE_SUGGESTED_PEOPLE = [
  { name: "Léa Dev", handle: "lea_dev", avatar: "L", role: "M1 Tech" },
  { name: "Max BDE", handle: "max_bde", avatar: "M", role: "B2 Digital" },
  {
    name: "Chloé Design",
    handle: "chloe_dsgn",
    avatar: "C",
    role: "B3 Design",
  },
  { name: "Alex Marketing", handle: "alex_mkt", avatar: "A", role: "M2 Com" },
  { name: "Sarah Code", handle: "sarah_code", avatar: "S", role: "B2 Tech" },
];

export default function ExplorePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [activeTab, setActiveFilter] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSuggestionsModalOpen, setIsSuggestionsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSuggestionsModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const categories = ["Tous", "Events", "Tech", "Design", "Jobs", "Gossip"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleTagClick = (tag: string) => {
    showToast(`Abonné au tag #${tag}`, "info");
  };

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Explorer"
        subtitle="le campus mds"
        titleClassName="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase bg-gradient-to-r from-foreground to-muted bg-clip-text text-transparent"
        subtitleClassName="text-xs sm:text-sm font-bold tracking-[0.25em] mt-1.5 text-muted"
        showBackButton={false}
      >
        <div className="space-y-8">
          <form onSubmit={handleSearch} className="relative group max-w-xl">
            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Chercher un scoop, un tag ou un étudiant..."
              className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-foreground outline-none shadow-xl"
            />
          </form>

          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 button-glass ${
                  activeTab === cat
                    ? "bg-gradient-to-b from-blue-600 to-blue-800 text-white border-blue-500/30 shadow-lg shadow-blue-500/20 scale-105"
                    : "glass-card border-white/10 text-muted hover:text-foreground hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </PageHeader>

      <div className="px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-12">
        {/* Main Trending Section */}
        <div className="min-w-0 space-y-12">
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <Flame className="text-orange-500" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                Top Scoops de la semaine
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {isLoading ? (
                <>
                  <ScoopSkeleton />
                  <ScoopSkeleton />
                </>
              ) : (
                TOP_SCOOPS.map((scoop) => (
                  <Link
                    key={scoop.id}
                    href={`/scoop/${scoop.id}`}
                    className="glass-card p-8 rounded-[2.5rem] border border-foreground/10 hover:bg-foreground/[0.02] dark:hover:bg-foreground/[0.01] hover:border-foreground/15 transition-all duration-200 group cursor-pointer block"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-[8px] font-black text-muted uppercase tracking-widest">
                        {scoop.category}
                      </div>
                      <span className="text-[10px] font-bold text-muted group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors flex items-center gap-1">
                        {scoop.likes} likes <ArrowUpRight size={12} />
                      </span>
                    </div>
                    <p className="text-xl font-medium text-foreground/95 dark:text-foreground leading-relaxed mb-4">
                      &ldquo;{scoop.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-foreground/10 flex items-center justify-center text-[8px] font-black border border-foreground/10 text-foreground">
                        {scoop.author[0]}
                      </div>
                      <span className="text-[10px] font-black text-muted uppercase tracking-widest">
                        {scoop.author}
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Suggestions */}
        <div className="min-w-0 space-y-12 lg:w-[340px]">
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <Users className="text-blue-500" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                À suivre
              </h2>
            </div>

            <div className="glass-card rounded-2xl lg:rounded-[2rem] border border-foreground/10 overflow-hidden shadow-xl w-full">
              {isLoading ? (
                <div className="p-4 space-y-3 sm:p-5 sm:space-y-4">
                  <UserSkeleton />
                  <UserSkeleton />
                  <UserSkeleton />
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-foreground/5">
                    {SUGGESTED_PEOPLE.map((user) => (
                      <li key={user.handle} className="group/list">
                        <div className="flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5 sm:py-4 hover:bg-foreground/[0.03] dark:hover:bg-foreground/[0.02] transition-colors duration-200 first:pt-4 sm:first:pt-5 last:pb-4 sm:last:pb-5">
                          <Link
                            href={`/profile/${user.handle}`}
                            className="flex items-center gap-3 min-w-0 flex-1 rounded-xl -m-1 p-1 focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent outline-none"
                          >
                            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center font-black text-xs sm:text-sm text-white border border-foreground/10 shadow-md shrink-0 group-hover/list:scale-105 transition-transform duration-200 ring-2 ring-transparent group-hover/list:ring-foreground/10">
                              {user.avatar}
                            </div>
                            <div className="min-w-0 flex-1 overflow-hidden">
                              <p className="text-sm font-black text-foreground group-hover/list:text-blue-600 dark:group-hover/list:text-blue-500 transition-colors whitespace-nowrap overflow-hidden text-ellipsis">
                                {user.name.split(" ")[0]}
                              </p>
                              <p className="text-[10px] text-muted font-bold uppercase tracking-wider truncate mt-0.5">
                                {user.role}
                              </p>
                            </div>
                          </Link>
                          <FollowButton
                            size="sm"
                            username={user.name}
                            initialIsFollowing={false}
                            className="shrink-0"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="p-3 pt-0 sm:p-4 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => setIsSuggestionsModalOpen(true)}
                      className="w-full py-3 rounded-xl sm:rounded-2xl sm:py-3.5 bg-foreground/5 dark:bg-foreground/10 border border-foreground/10 dark:border-foreground/20 text-[10px] font-black uppercase tracking-widest text-muted hover:text-foreground hover:bg-foreground/10 dark:hover:bg-foreground/15 hover:border-foreground/15 dark:hover:border-foreground/25 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Users size={14} />
                      Voir plus de profils
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Modal "Voir plus de profils" */}
          <AnimatePresence>
            {isSuggestionsModalOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsSuggestionsModalOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] cursor-pointer"
                />
                <div className="fixed inset-0 flex items-center justify-center z-[201] pointer-events-none p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="suggestions-modal-title"
                    className="w-full max-w-md max-h-[85vh] flex flex-col glass-card rounded-[2.5rem] border border-foreground/10 shadow-2xl overflow-hidden pointer-events-auto bg-background/95 dark:bg-[#0f172a]/95"
                  >
                    <div className="flex items-center justify-between px-6 py-5 border-b border-foreground/10 shrink-0">
                      <h2
                        id="suggestions-modal-title"
                        className="text-base font-black uppercase tracking-tight text-foreground"
                      >
                        Suggestions à suivre
                      </h2>
                      <button
                        type="button"
                        onClick={() => setIsSuggestionsModalOpen(false)}
                        aria-label="Fermer"
                        className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <ul className="overflow-y-auto p-4 space-y-1 divide-y divide-foreground/5 no-scrollbar">
                      {[...SUGGESTED_PEOPLE, ...MORE_SUGGESTED_PEOPLE].map(
                        (user) => (
                          <li key={user.handle}>
                            <div className="flex items-center justify-between gap-3 py-4 first:pt-0 hover:bg-foreground/[0.03] dark:hover:bg-foreground/[0.02] rounded-xl px-3 -mx-3 transition-colors">
                              <Link
                                href={`/profile/${user.handle}`}
                                onClick={() => setIsSuggestionsModalOpen(false)}
                                className="flex items-center gap-3 min-w-0 flex-1"
                              >
                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center font-black text-sm text-white border border-foreground/10 shadow-md shrink-0">
                                  {user.avatar}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-black text-foreground truncate">
                                    {user.name}
                                  </p>
                                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider truncate mt-0.5">
                                    {user.role}
                                  </p>
                                </div>
                              </Link>
                              <FollowButton
                                size="sm"
                                username={user.name}
                                initialIsFollowing={false}
                                className="shrink-0"
                              />
                            </div>
                          </li>
                        ),
                      )}
                    </ul>
                  </motion.div>
                </div>
              </>
            )}
          </AnimatePresence>

          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <Hash className="text-purple-500" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                Tags populaires
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "MDSLife",
                "Tech",
                "BDE",
                "Partiels",
                "Alternance",
                "Cafe",
                "Gala2026",
              ].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className="px-4 py-2 rounded-full glass-card border border-white/10 text-[9px] font-black uppercase tracking-widest text-muted hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/5 cursor-pointer transition-all duration-300 button-glass"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
