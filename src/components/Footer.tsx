"use client";

import { Github, Instagram, Twitter, Zap } from "lucide-react";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="relative z-10 pt-10 pb-6 border-t border-black/[0.05] dark:border-white/[0.05] bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand & Socials */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-6 h-6 bg-slate-900 dark:bg-white rounded-lg flex items-center justify-center shadow-lg shadow-black/10 dark:shadow-none">
              <Zap
                className="text-white dark:text-slate-900 fill-current"
                size={12}
              />
            </div>
            <span className="text-[10px] font-black tracking-[0.2em] text-slate-900 dark:text-white uppercase">
              MDS <span className="text-slate-400 font-medium">SCOOP</span>
            </span>
          </Link>
          <div className="h-4 w-[1px] bg-black/5 dark:bg-white/10 hidden md:block" />
          <div className="flex gap-4">
            {[
              { Icon: Instagram, href: "https://instagram.com" },
              { Icon: Twitter, href: "https://twitter.com" },
              { Icon: Github, href: "https://github.com" },
            ].map(({ Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Compact Links */}
        <div className="flex gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          <Link
            href="/"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Accueil
          </Link>
          <Link
            href="/privacy"
            className="hover:text-blue-500 transition-colors"
          >
            Confidentialité
          </Link>
          <Link href="/legal" className="hover:text-blue-500 transition-colors">
            Conditions
          </Link>
          <Link
            href="/support"
            className="hover:text-blue-500 transition-colors"
          >
            Support
          </Link>
        </div>

        {/* Status & Copyright */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            <span className="w-1 h-1 rounded-full bg-green-500" />
            <span className="text-[8px] font-black tracking-widest text-slate-600 dark:text-slate-400 uppercase">
              Status OK
            </span>
          </div>
          <p className="text-[8px] font-black tracking-widest text-slate-400 uppercase">
            © {new Date().getFullYear()} MDS
          </p>
        </div>
      </div>
    </footer>
  );
};
