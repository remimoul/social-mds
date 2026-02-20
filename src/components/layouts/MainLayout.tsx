"use client";

import { type ReactNode, useState } from "react";
import { Menu } from "lucide-react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { cn } from "@/lib/utils";
import { useModal } from "@/context/ModalContext";
import { BaseLayout } from "./BaseLayout";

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
  const { toggleMobileMenu } = useModal();

  return (
    <BaseLayout
      sidebar={
        <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      }
      rightPanel={showRightPanel ? <RightPanel /> : undefined}
      maxWidth={maxWidth}
      contentClassName={cn(
        isExpanded ? "lg:ml-[280px]" : "lg:ml-[100px]",
        "transition-all duration-500",
        showRightPanel ? "xl:pr-[380px]" : "pr-0",
        "px-4 lg:px-8"
      )}
    >
      {/* Floating Mobile Burger Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-[100] w-11 h-11 rounded-xl glass-card border-white/10 bg-[#020617]/80 backdrop-blur-lg flex items-center justify-center text-white/60 hover:text-white transition-all shadow-2xl active:scale-90"
        aria-label="Menu"
      >
        <Menu size={22} />
      </button>

      {children}
    </BaseLayout>
  );
};
