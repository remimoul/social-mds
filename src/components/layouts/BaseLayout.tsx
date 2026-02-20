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
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30 overflow-x-hidden relative">
      {/* Premium 'Silk & Refraction' Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#020617]">
        {/* Layer 1: Ambient Mesh Base */}
        <div className="absolute inset-0 bg-[radial-gradient(at_0%_0%,rgba(29,78,216,0.15)_0%,transparent_50%),radial-gradient(at_100%_100%,rgba(79,70,229,0.1)_0%,transparent_50%)]" />
        
        {/* Layer 2: Moving Color Silk - Large stretched shapes for glass distortion */}
        <motion.div
          animate={{ 
            x: ["-20%", "20%", "-20%"],
            y: ["-10%", "10%", "-10%"],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[120vw] h-[60vh] bg-blue-600/10 blur-[140px] skew-y-12"
        />
        
        <motion.div
          animate={{ 
            x: ["20%", "-20%", "20%"],
            y: ["10%", "-10%", "20%"],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[120vw] h-[60vh] bg-indigo-600/10 blur-[140px] -skew-y-12"
        />

        {/* Layer 3: Structural Highlights - These "pop" through the glass */}
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent rotate-45" />
        <div className="absolute bottom-[30%] right-[10%] w-[30vw] h-[1px] bg-gradient-to-r from-transparent via-indigo-500/15 to-transparent -rotate-12" />

        {/* Layer 4: Architectural Details */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:10rem_10rem]" />
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.05] mix-blend-overlay" />
        
        {/* Layer 5: Studio Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_90%)] opacity-60" />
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
