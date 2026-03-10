"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Home, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-blue-600/10 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 blur-[140px] rounded-full"
        />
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
              rotate: [0, 10, -10, 0],
              y: [0, -5, 5, 0],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-3xl flex items-center justify-center shadow-2xl shadow-blue-500/10"
          >
            <Search size={48} className="text-blue-500 opacity-50" />
          </motion.div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
            <span className="text-sm font-black">404</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter">
            Scoop Introuvable
          </h1>
          <p className="text-white/40 italic font-medium max-w-md mx-auto leading-relaxed">
            On a fouillé tout le campus, mais ce scoop semble s&apos;être
            volatilisé dans les couloirs du digital.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-card border-white/10 flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />{" "}
            Retour
          </button>
          <Link
            href="/feed"
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <Home size={16} /> Fil d&apos;actualité
          </Link>
        </div>

        {/* Decorative element */}
        <div className="pt-12 opacity-10">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto" />
        </div>
      </motion.div>
    </div>
  );
}
