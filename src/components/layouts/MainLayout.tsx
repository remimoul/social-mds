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
        isExpanded ? "lg:ml-[340px]" : "lg:ml-[120px]",
        "xl:mx-auto px-4 lg:px-0"
      )}
    >
      {/* Floating Mobile Burger Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-6 left-6 z-[60] w-12 h-12 rounded-2xl glass-card border-white/10 bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all shadow-2xl"
        aria-label="Menu"
      >
        <Menu size={24} />
      </button>

      {children}
    </BaseLayout>
  );
};
