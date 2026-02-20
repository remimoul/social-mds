"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Flame, Hash, Search, Users } from "lucide-react";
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

export default function ExplorePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [activeTab, setActiveFilter] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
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
        showBackButton={false}
      >
        <div className="space-y-8">
          <form onSubmit={handleSearch} className="relative group max-w-2xl">
            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Chercher un scoop, un tag ou un étudiant..."
              className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-white outline-none shadow-2xl border-white/5"
            />
          </form>

          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === cat
                    ? "bg-white text-black shadow-xl scale-105"
                    : "glass-card border-white/5 text-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </PageHeader>

      <div className="px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Trending Section */}
        <div className="lg:col-span-2 space-y-12">
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <Flame className="text-orange-500" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">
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
                    className="glass-card p-8 rounded-[2.5rem] border-white/10 hover:bg-white/[0.02] transition-all group cursor-pointer block"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-black text-white/40 uppercase tracking-widest">
                        {scoop.category}
                      </div>
                      <span className="text-[10px] font-bold text-white/20 group-hover:text-blue-400 transition-colors flex items-center gap-1">
                        {scoop.likes} likes <ArrowUpRight size={12} />
                      </span>
                    </div>
                    <p className="text-xl font-medium italic text-white/90 leading-relaxed mb-4">
                      &ldquo;{scoop.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-black border border-white/5">
                        {scoop.author[0]}
                      </div>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">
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
        <div className="space-y-12">
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <Users className="text-blue-400" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">
                À suivre
              </h2>
            </div>

            <div className="glass-card p-5 lg:p-6 rounded-[2.5rem] border-white/10 space-y-6 bg-white/5">
              {isLoading ? (
                <>
                  <UserSkeleton />
                  <UserSkeleton />
                  <UserSkeleton />
                </>
              ) : (
                <div className="space-y-5">
                  {SUGGESTED_PEOPLE.map((user) => (
                    <div
                      key={user.handle}
                      className="flex items-center justify-between gap-2 group"
                    >
                      <Link
                        href={`/profile/${user.handle}`}
                        className="flex items-center gap-2.5 min-w-0 flex-1"
                      >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center font-black text-[10px] border border-white/5 shadow-inner shrink-0 group-hover:scale-105 transition-transform">
                          {user.avatar}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors whitespace-nowrap overflow-visible">
                            {user.name.split(' ')[0]}
                          </p>
                          <p className="text-[9px] text-white/20 font-black uppercase tracking-widest truncate">
                            @{user.handle}
                          </p>
                        </div>
                      </Link>
                      <FollowButton
                        size="sm"
                        username={user.name}
                        initialIsFollowing={false}
                        className="shrink-0 scale-90 origin-right"
                      />
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => showToast("Chargement de plus de suggestions...", "info")}
                className="w-full py-4 rounded-2xl bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/10 transition-all"
              >
                Voir plus de profils
              </button>
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <Hash className="text-purple-400" size={20} />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">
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
                <span
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="px-4 py-2 rounded-full glass-card border-white/10 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:border-white/30 cursor-pointer transition-all"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
