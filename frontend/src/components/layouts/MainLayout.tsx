"use client";

import { Menu } from "lucide-react";
import { type ReactNode, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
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
      maxWidth="max-w-none"
      contentClassName={cn(
        "transition-all duration-500 min-h-screen",
        // Reserve space for sidebars on Desktop using padding instead of margin
        isExpanded
          ? "lg:pl-[var(--sidebar-expanded-width)]"
          : "lg:pl-[var(--sidebar-collapsed-width)]",
        showRightPanel ? "xl:pr-[var(--right-panel-width)]" : "pr-0",
      )}
    >
      {/* Floating Mobile Burger Button */}
      <button
        type="button"
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-[100] w-11 h-11 rounded-xl glass-card border-foreground/10 bg-background/80 dark:bg-[#020617]/80 backdrop-blur-lg flex items-center justify-center text-muted hover:text-foreground transition-all shadow-2xl active:scale-90"
        aria-label="Menu"
      >
        <Menu size={22} />
      </button>

      {/* Centered Content Wrapper - This ensures the feed is always in the middle of the available space */}
      <div
        className={cn("mx-auto py-8 lg:py-12 px-4 sm:px-6 lg:px-8", maxWidth)}
      >
        {children}
      </div>
    </BaseLayout>
  );
};
