"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  showBreadcrumbs?: boolean;
  action?: React.ReactNode;
  sticky?: boolean;
  className?: string;
  /** Optional extra classes for the title (e.g. gradient, size) */
  titleClassName?: string;
  /** Optional extra classes for the subtitle */
  subtitleClassName?: string;
  children?: React.ReactNode;
}

export const PageHeader = ({
  title,
  subtitle,
  showBackButton = true,
  showBreadcrumbs = true,
  action,
  sticky = true,
  className,
  titleClassName,
  subtitleClassName,
  children,
}: PageHeaderProps) => {
  const router = useRouter();

  return (
    <header
      className={cn(
        "z-40 bg-background/80 backdrop-blur-xl border-b border-foreground/5",
        sticky && "sticky top-0",
        className,
      )}
    >
      <div className="px-8 py-8 space-y-6">
        {showBreadcrumbs && <Breadcrumbs />}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            {showBackButton && (
              <button
                type="button"
                onClick={() => router.back()}
                aria-label="Retour à la page précédente"
                className="w-10 h-10 rounded-full glass-card border-foreground/10 flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <div>
              <h1
                className={cn(
                  "text-xl font-black tracking-tight uppercase text-foreground",
                  titleClassName,
                )}
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  className={cn(
                    "text-[10px] font-bold text-muted uppercase tracking-[0.2em]",
                    subtitleClassName,
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
        {children}
      </div>
    </header>
  );
};
