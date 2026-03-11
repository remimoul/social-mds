"use client";

import { motion } from "framer-motion";
import { AlertCircle, Home, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("System Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-red-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-orange-600/10 blur-[140px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full text-center space-y-12"
      >
        {/* Animated Icon */}
        <div className="relative mx-auto w-32 h-32">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-full h-full bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-3xl flex items-center justify-center shadow-2xl shadow-red-500/10"
          >
            <AlertCircle size={48} className="text-red-500 opacity-50" />
          </motion.div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-xl">
            <span className="text-sm font-black">500</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-black uppercase tracking-tighter">
            Bug dans la Matrice
          </h1>
          <p className="text-white/40 italic font-medium max-w-md mx-auto leading-relaxed">
            Le serveur a eu un coup de chaud. Nos meilleurs techniciens (et un
            peu d&apos;IA) sont sur le coup.
          </p>
          {error.digest && (
            <p className="text-[10px] font-mono text-white/10 mt-4 uppercase tracking-widest">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-card border-white/10 flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all group"
          >
            <RefreshCcw
              size={16}
              className="group-hover:rotate-180 transition-transform duration-500"
            />{" "}
            Réessayer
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
