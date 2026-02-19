"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";

export default function LegalPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center pt-48 pb-20 px-6">
      <div className="relative z-10 w-full max-w-3xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-slate-300/50 dark:border-white/10 text-slate-900 dark:text-white shadow-none bg-white/40 dark:bg-white/5">
            <Scale size={18} className="text-amber-500" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">
              Légal
            </span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-slate-950 dark:text-white">
            Transparence <br />
            <span className="text-slate-400 dark:opacity-40 font-light">
              & Engagement.
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-10 md:p-16 rounded-[60px] border-white/10 space-y-8 text-white/70"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-2">
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">
                Éditeur
              </h2>
              <p className="text-sm font-bold">MyDigitalSchool France</p>
              <p className="text-xs">Campus Experience Lab</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">
                Hébergement
              </h2>
              <p className="text-sm font-bold">Vercel Inc.</p>
              <p className="text-xs">Région Europe (Paris)</p>
            </section>
          </div>

          <section className="space-y-4 pt-8 border-t border-slate-200 dark:border-white/5">
            <h2 className="text-xl font-black dark:text-white">
              Conditions d'Utilisation
            </h2>
            <p className="text-sm leading-relaxed font-medium">
              L'accès à MDS Scoop est strictement réservé aux étudiants et
              intervenants munis d'une adresse email @mydigitalschool.com. Toute
              usurpation d'identité ou comportement inapproprié entraînera un
              bannissement immédiat.
            </p>
          </section>
        </motion.div>
      </div>
    </main>
  );
}
