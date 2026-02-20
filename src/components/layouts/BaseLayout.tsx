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
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className={cn(
            "absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] blur-[140px] rounded-full",
            glowColors.top,
          )}
        />
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className={cn(
            "absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] blur-[140px] rounded-full",
            glowColors.bottom,
          )}
        />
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
