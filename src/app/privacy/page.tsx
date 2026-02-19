"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center pt-48 pb-20 px-6">
      <div className="relative z-10 w-full max-w-3xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-slate-300/50 dark:border-white/10 text-slate-900 dark:text-white shadow-none bg-white/40 dark:bg-white/5">
            <Shield size={18} className="text-blue-500" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">
              Confidentialité
            </span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-slate-950 dark:text-white">
            Vos données sont <br />
            <span className="text-slate-400 dark:opacity-40 font-light">
              en sécurité.
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-10 md:p-16 rounded-[60px] border-white/10 space-y-8 text-white/70"
        >
          <section className="space-y-4">
            <h2 className="text-xl font-black dark:text-white">
              1. Collecte des données
            </h2>
            <p className="text-sm leading-relaxed font-medium">
              Nous collectons uniquement votre email académique MyDigitalSchool
              pour valider votre appartenance à la communauté. Aucune donnée
              personnelle n'est revendue à des tiers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black dark:text-white">
              2. Utilisation des informations
            </h2>
            <p className="text-sm leading-relaxed font-medium">
              Vos données servent exclusivement à la personnalisation de votre
              expérience sur MDS Scoop et à la modération du réseau par nos
              outils d'intelligence artificielle.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black dark:text-white">
              3. Vos droits
            </h2>
            <p className="text-sm leading-relaxed font-medium">
              Conformément au RGPD, vous disposez d'un droit d'accès, de
              rectification et de suppression de vos données via votre espace
              profil ou sur simple demande.
            </p>
          </section>
        </motion.div>
      </div>
    </main>
  );
}
