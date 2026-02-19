"use client";

import { AnimatePresence } from "framer-motion";
import { ChevronLeft, LayoutDashboard, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PostCard } from "@/components/dashboard/PostCard";
import LeftSidebar from "@/components/LeftSidebar";

type Post = {
  id: string;
  content: string;
  status: "VISIBLE" | "PENDING" | "REJECTED";
  createdAt: string;
};

const MOCK_MY_POSTS: Post[] = [
  {
    id: "101",
    content:
      "Mon premier scoop sur Pulse ! La cafet va enfin proposer des options vegan 🌱✨",
    status: "VISIBLE",
    createdAt: new Date().toISOString(),
  },
  {
    id: "102",
    content:
      "Quelqu'un a perdu une clé USB à l'étage 2 ? Je l'ai déposée à l'accueil.",
    status: "PENDING",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "103",
    content:
      "Ceci est un test qui va être rejeté par la modération IA car il contient des mots interdits.",
    status: "REJECTED",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>(MOCK_MY_POSTS);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, _setIsLoading] = useState(false);

  const handleDelete = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`transition-all duration-500 max-w-5xl mx-auto py-24 px-6 relative z-10 ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="mb-16 space-y-8">
          <Link
            href="/feed"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group"
          >
            <ChevronLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Retour au Hub
            </span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-white/10 bg-white/5 shadow-xl">
                <LayoutDashboard size={18} className="text-blue-400" />
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white">
                  Mon Espace Personnel
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
                Gestion des <br />
                <span className="font-light text-white/40">scoops.</span>
              </h1>
            </div>

            <div className="glass-card px-8 py-6 rounded-[2.5rem] border-white/10 bg-white/5 min-w-[220px] shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles size={16} className="text-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">
                  Statistiques
                </span>
              </div>
              <p className="text-4xl font-black text-white">{posts.length}</p>
              <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
                Scoops publiés
              </p>
            </div>
          </div>
        </header>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 opacity-20">
            <Loader2 className="animate-spin" size={32} />
            <p className="text-[10px] font-black uppercase tracking-[0.4em]">
              Chargement...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="py-24 text-center glass-card rounded-[3rem] border-white/5 border-dashed bg-white/5">
            <p className="text-white/40 font-medium italic mb-8">
              Aucun scoop à l&apos;horizon.
            </p>
            <Link
              href="/feed"
              className="px-8 py-4 rounded-full bg-white text-black font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl"
            >
              Lancer mon premier scoop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} onDelete={handleDelete} />
              ))}
            </AnimatePresence>
          </div>
        )}

        <footer className="mt-24 py-12 border-t border-white/5 text-center opacity-20">
          <p className="text-[9px] font-black uppercase tracking-[0.5em]">
            Fin de votre journal personnel
          </p>
        </footer>
      </main>
    </div>
  );
}
