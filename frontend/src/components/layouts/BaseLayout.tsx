"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseLayoutProps {
  children: ReactNode;
  sidebar: ReactNode;
  rightPanel?: ReactNode;
  maxWidth?: string;
  contentClassName?: string;
  glowColors?: {
    top?: string;
    bottom?: string;
  };
}

export const BaseLayout = ({
  children,
  sidebar,
  rightPanel,
  maxWidth = "max-w-[650px]",
  contentClassName,
  glowColors = {
    top: "bg-blue-600/10",
    bottom: "bg-purple-600/10",
  },
}: BaseLayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-blue-500/30 overflow-x-hidden relative transition-colors duration-500">
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-background">
        
        {/* --- DARK MODE (Pulse Atmosphere) --- */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(at_0%_0%,rgba(29,78,216,0.15)_0%,transparent_50%),radial-gradient(at_100%_100%,rgba(79,70,229,0.1)_0%,transparent_50%)]" />
          <motion.div
            animate={{ x: ["-20%", "20%", "-20%"], y: ["-10%", "10%", "-10%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[10%] w-[120vw] h-[60vh] bg-blue-600/10 blur-[140px] skew-y-12"
          />
          <motion.div
            animate={{ x: ["20%", "-20%", "20%"], y: ["10%", "-10%", "20%"] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-[20%] -right-[10%] w-[120vw] h-[60vh] bg-indigo-600/10 blur-[140px] -skew-y-12"
          />
        </div>

        {/* Noise overlay */}
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.05] mix-blend-overlay" />
      </div>

      {sidebar}

      <main
        className={cn(
          "mx-auto min-h-screen transition-all duration-500 relative z-10 pb-24 lg:pb-0",
          maxWidth,
          contentClassName,
        )}
      >
        {children}
      </main>

      {rightPanel}
    </div>
  );
};
