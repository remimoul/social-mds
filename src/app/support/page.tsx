"use client";

import { motion } from "framer-motion";
import { HelpCircle, Mail, MessageCircle } from "lucide-react";

export default function SupportPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center pt-48 pb-20 px-6">
      <div className="relative z-10 w-full max-w-3xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border-slate-300/50 dark:border-white/10 text-slate-900 dark:text-white shadow-none bg-white/40 dark:bg-white/5">
            <HelpCircle size={18} className="text-green-500" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">
              Support
            </span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-slate-950 dark:text-white">
            Besoin d&apos;aide <br />
            <span className="text-slate-400 dark:opacity-40 font-light">
              ou d&apos;un conseil ?
            </span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-10 rounded-[50px] border-white/10 space-y-4"
          >
            <Mail className="text-blue-400" size={24} />
            <h2 className="text-lg font-black text-white">Email</h2>
            <p className="text-sm text-white/50 font-medium">
              Une question technique ? Contactez notre équipe.
            </p>
            <a
              href="mailto:support@mds-scoop.fr"
              className="text-sm font-black text-white underline underline-offset-4 hover:text-blue-400 transition-colors"
            >
              support@mds-scoop.fr
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-10 rounded-[50px] border-white/10 space-y-4"
          >
            <MessageCircle className="text-purple-400" size={24} />
            <h2 className="text-lg font-black text-white">FAQ</h2>
            <p className="text-sm text-white/50 font-medium">
              Consultez les questions les plus fréquentes de la communauté.
            </p>
            <button
              type="button"
              className="text-sm font-black text-white underline underline-offset-4 hover:text-purple-400 transition-colors"
            >
              Voir la FAQ
            </button>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
