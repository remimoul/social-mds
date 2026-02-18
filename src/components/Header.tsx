"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export const Header = () => {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-8 mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2"
      >
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Zap className="text-white fill-white" size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          MyDigitalScoop
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <a
          href="#login"
          className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium backdrop-blur-md text-white"
        >
          Se connecter
        </a>
      </motion.div>
    </nav>
  );
};
