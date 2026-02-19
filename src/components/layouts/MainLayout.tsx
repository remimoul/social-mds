"use client";

import { motion } from "framer-motion";
import { type ReactNode, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";

interface MainLayoutProps {
  children: ReactNode;
  showRightPanel?: boolean;
  maxWidth?: string;
}

export const MainLayout = ({
  children,
  showRightPanel = true,
  maxWidth = "max-w-[650px]",
}: MainLayoutProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      {/* Animated Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full"
        />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`mx-auto min-h-screen transition-all duration-500 ${maxWidth} ${
          isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"
        }`}
      >
        {children}
      </main>

      {showRightPanel && <RightPanel />}
    </div>
  );
};
