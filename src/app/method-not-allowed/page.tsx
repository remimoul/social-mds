"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Ban, Home } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MethodNotAllowed() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-zinc-600/10 blur-[140px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full text-center space-y-12"
      >
        {/* Animated Icon */}
        <div className="relative mx-auto w-32 h-32">
          <div className="w-full h-full bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-3xl flex items-center justify-center shadow-2xl">
            <Ban size={48} className="text-white opacity-20" />
          </div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center shadow-xl font-black text-xs">
            405
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter">
            Action Non Autorisée
          </h1>
          <p className="text-white/40 italic font-medium max-w-md mx-auto leading-relaxed">
            La méthode utilisée pour cette requête n&apos;est pas autorisée sur
            cette ressource.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-card border-white/10 flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all group"
          >
            <ArrowLeft size={16} /> Retour
          </button>
          <Link
            href="/feed"
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <Home size={16} /> Accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
