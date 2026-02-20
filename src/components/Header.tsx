"use client";

import { Menu, Zap } from "lucide-react";
import Link from "next/link";
import { useModal } from "@/context/ModalContext";
import { ThemeToggle } from "./ThemeToggle";

export const Header = () => {
  const { toggleMobileMenu } = useModal();

  return (
    <header className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-7xl z-[100]">
      <nav className="glass-card px-6 md:px-10 py-4 md:py-5 flex items-center justify-between border-foreground/10 rounded-full shadow-2xl">
        <Link href="/" className="flex items-center gap-2 md:gap-3 cursor-pointer group">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <Zap className="text-slate-900 fill-current w-4 h-4 md:w-5 md:h-5" />
          </div>
          <span className="text-sm md:text-lg font-black tracking-[0.2em] text-foreground uppercase">
            MDS <span className="text-slate-400 font-medium">SCOOP</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Link
            href="/#portal"
            className="px-6 md:px-8 py-2.5 md:py-3.5 rounded-full bg-white text-slate-900 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-90 transition-all active:scale-95 shadow-xl"
          >
            Se Connecter
          </Link>
        </div>
      </nav>
    </header>
  );
};
