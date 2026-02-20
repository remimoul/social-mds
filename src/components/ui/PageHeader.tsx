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
  children,
}: PageHeaderProps) => {
  const router = useRouter();

  return (
    <header
      className={cn(
        "z-40 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5",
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
                className="w-10 h-10 rounded-full glass-card border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <div>
              <h1 className="text-xl font-black tracking-tight uppercase">
                {title}
              </h1>
              {subtitle && (
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">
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
