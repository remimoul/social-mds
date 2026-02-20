"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  Loader2,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PostCard } from "@/components/dashboard/PostCard";
import { MainLayout } from "@/components/layouts/MainLayout";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";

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
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>(MOCK_MY_POSTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title="Gestion des scoops"
        subtitle="Mon Espace Personnel"
        action={
          <div className="glass-card px-6 py-3 rounded-2xl border border-foreground/10 bg-foreground/5 flex items-center gap-4 shadow-lg dark:shadow-xl">
            <Sparkles size={14} className="text-amber-500" />
            <div>
              <p className="text-xl font-black leading-none text-foreground">{posts.length}</p>
              <p className="text-[8px] font-bold text-muted uppercase tracking-widest">
                Scoops publiés
              </p>
            </div>
          </div>
        }
      />

      <div className="px-6 py-10">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-muted">
            <Loader2 className="animate-spin" size={32} />
            <p className="text-[10px] font-black uppercase tracking-[0.4em]">
              Chargement...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <EmptyState
            icon={MessageSquare}
            title="Aucun scoop à l'horizon"
            description="C'est le moment idéal pour partager ta première info exclusive avec le campus !"
            actionLabel="Lancer mon premier scoop"
            onAction={() => router.push("/feed")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} onDelete={handleDelete} />
              ))}
            </AnimatePresence>
          </div>
        )}

        <footer className="mt-24 py-12 border-t border-foreground/10 text-center text-muted">
          <p className="text-[9px] font-black uppercase tracking-[0.5em]">
            Fin de votre journal personnel
          </p>
        </footer>
      </div>
    </MainLayout>
  );
}
