"use client";

import { type ReactNode, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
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

  return (
    <BaseLayout
      sidebar={
        <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      }
      rightPanel={showRightPanel ? <RightPanel /> : undefined}
      maxWidth={maxWidth}
      contentClassName={cn(isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto")}
    >
      {children}
    </BaseLayout>
  );
};
