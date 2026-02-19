"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ScoopCard } from "@/components/ScoopCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { INITIAL_SCOOPS } from "@/lib/mockData";

export default function ScoopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const scoop = INITIAL_SCOOPS.find((s) => s.id === id);

  if (!scoop) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-8 gap-6 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">
          Scoop introuvable
        </h1>
        <p className="text-white/40 max-w-md italic">
          Ce scoop a peut-être été supprimé par son auteur ou par la modération.
        </p>
        <Link
          href="/feed"
          className="px-8 py-3 rounded-full bg-blue-600 text-white font-black uppercase tracking-widest hover:scale-105 transition-all"
        >
          Retour au fil d'actualité
        </Link>
      </div>
    );
  }

  return (
    <MainLayout>
      <ReadingProgress />
      <PageHeader title="Détails du Scoop" subtitle="Fil de discussion" />

      <div className="px-4 py-10">
        <ScoopCard scoop={scoop} isDetailView={true} />

        <div className="py-16 text-center space-y-4 opacity-30">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
          <p className="text-xs font-black uppercase tracking-[0.6em] text-white">
            Fin de la conversation
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
