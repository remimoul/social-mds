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
        
        {/* --- DARK MODE ONLY --- */}
        <div className="absolute inset-0 dark:block hidden">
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

        {/* --- LIGHT MODE ONLY (Warm Paper / Premium) --- */}
        <div className="absolute inset-0 dark:hidden block">
          {/* Base warm tint */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(250,249,247,0.98)_0%,rgba(245,244,240,0.95)_50%,#f5f4f0_100%)]" />
          {/* Soft orbs: cool top-right, warm bottom-left */}
          <div className="absolute top-0 right-0 w-[85vw] h-[70vh] max-w-[900px] bg-blue-50/50 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[75vw] h-[65vh] max-w-[700px] bg-amber-50/40 blur-[110px] rounded-full -translate-x-1/3 translate-y-1/4" />
          <div className="absolute top-1/2 left-1/2 w-[60vw] h-[40vh] bg-violet-50/25 blur-[80px] rounded-full -translate-x-1/2 -translate-y-1/2" />
          {/* Subtle structure: light grid only in center */}
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,transparent_20%,black_100%)]" />
        </div>

        {/* Noise overlay for texture */}
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.02] dark:opacity-[0.05] mix-blend-overlay" />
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
