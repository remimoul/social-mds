"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="fixed top-8 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] max-w-7xl z-[100]">
      <nav className="glass-card px-10 py-5 flex items-center justify-between border-white/10 rounded-full shadow-2xl">
        <Link
          href="/"
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <Zap className="text-slate-900 fill-current" size={20} />
          </div>
          <span className="text-lg font-black tracking-[0.2em] text-white uppercase">
            MDS <span className="text-slate-400 font-medium">SCOOP</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/#portal"
            className="px-8 py-3.5 rounded-full bg-white text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-90 transition-all active:scale-95 shadow-xl"
          >
            Se Connecter
          </Link>
        </div>
      </nav>
    </header>
  );
};
