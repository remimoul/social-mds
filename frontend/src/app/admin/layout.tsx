"use client";

import { Menu } from "lucide-react";
import { AdminSidebar } from "@/components/AdminSidebar";
import { BaseLayout } from "@/components/layouts/BaseLayout";
import { useModal } from "@/context/ModalContext";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toggleMobileMenu } = useModal();

  return (
    <BaseLayout
      sidebar={<AdminSidebar />}
      maxWidth="max-w-none"
      contentClassName="lg:ml-[var(--sidebar-collapsed-width)] px-6 lg:px-12 pb-20 pt-24 transition-all duration-500"
      glowColors={{
        top: "bg-blue-950/20",
        bottom: "bg-indigo-950/20",
      }}
    >
      {/* Floating Mobile Burger Button for Admin */}
      <button
        type="button"
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-6 left-6 z-[60] w-12 h-12 rounded-2xl glass-card border border-foreground/10 bg-foreground/5 flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/10 transition-all shadow-lg dark:shadow-xl"
        aria-label="Menu Admin"
      >
        <Menu size={24} />
      </button>

      {children}
    </BaseLayout>
  );
}
