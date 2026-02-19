"use client";

import { motion } from "framer-motion";
import { Home, Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function Forbidden() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-amber-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-yellow-600/10 blur-[140px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full text-center space-y-12"
      >
        {/* Animated Icon */}
        <div className="relative mx-auto w-32 h-32">
          <motion.div
            animate={{
              rotateY: [0, 180, 360],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-3xl flex items-center justify-center shadow-2xl shadow-amber-500/10"
          >
            <ShieldAlert size={48} className="text-amber-500 opacity-50" />
          </motion.div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center shadow-xl border border-white/10">
            <Lock size={20} className="text-white" />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter text-amber-500">
            Accès Refusé
          </h1>
          <div className="space-y-2">
            <p className="text-white/60 font-black text-xs uppercase tracking-widest">
              Erreur 403
            </p>
            <p className="text-white/40 italic font-medium max-w-md mx-auto leading-relaxed">
              Ce contenu est réservé aux membres VIP ou nécessite d&apos;être
              connecté au WiFi du campus.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/feed"
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <Home size={16} /> Retour au flux
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
