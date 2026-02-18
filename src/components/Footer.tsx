"use client";

import { Zap } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative z-10 py-12 border-t border-white/5 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Zap className="text-blue-500" size={20} />
          <span className="font-bold text-zinc-300">MyDigitalScoop</span>
        </div>
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} MyDigitalSchool. Tous droits réservés.
        </p>
        <div className="flex gap-6 text-sm text-zinc-400">
          <a
            href="/politique-confidentialite"
            className="hover:text-white transition-colors"
          >
            Confidentialité
          </a>
          <a
            href="/conditions-utilisation"
            className="hover:text-white transition-colors"
          >
            Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};
