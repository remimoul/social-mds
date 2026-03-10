"use client";

import { Sparkles } from "lucide-react";

export const AIInsights = () => (
  <div className="glass-card p-10 rounded-[3.5rem] border border-foreground/10 shadow-lg dark:shadow-2xl col-span-1 lg:col-span-3 mt-12 bg-gradient-to-br from-foreground/[0.03] to-transparent">
    <div className="flex items-center gap-3 mb-8">
      <Sparkles className="text-amber-500 dark:text-amber-400" size={20} />
      <h3 className="text-sm font-black uppercase tracking-[0.3em] text-foreground">
        AI Insights
      </h3>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      <div className="space-y-3">
        <p className="text-[10px] font-black text-blue-500 dark:text-blue-400 uppercase tracking-widest">
          Tendance active
        </p>
        <p className="text-sm text-foreground font-medium leading-relaxed italic">
          &ldquo;L&apos;activité à Paris est en hausse de 12% le lundi matin.
          Organiser un événement BDE à 10h pourrait maximiser
          l&apos;engagement.&rdquo;
        </p>
      </div>
      <div className="space-y-3 border-x border-foreground/10 px-8">
        <p className="text-[10px] font-black text-purple-500 dark:text-purple-400 uppercase tracking-widest">
          Point de vigilance
        </p>
        <p className="text-sm text-foreground font-medium leading-relaxed italic">
          &ldquo;Augmentation des termes de fatigue scolaire sur Lyon. Pensez à
          relayer les ressources bien-être de l&apos;école.&rdquo;
        </p>
      </div>
      <div className="space-y-3">
        <p className="text-[10px] font-black text-green-500 dark:text-green-400 uppercase tracking-widest">
          Opportunité
        </p>
        <p className="text-sm text-foreground font-medium leading-relaxed italic">
          &ldquo;Le hashtag #Jobs est très utilisé à Nantes mais peu de réponses
          sont postées. Les intervenants devraient être sollicités.&rdquo;
        </p>
      </div>
    </div>
  </div>
);
