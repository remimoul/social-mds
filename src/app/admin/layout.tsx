"use client";

import { AdminSidebar } from "@/components/AdminSidebar";
import { BaseLayout } from "@/components/layouts/BaseLayout";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BaseLayout
      sidebar={<AdminSidebar />}
      maxWidth="max-w-none"
      contentClassName="pl-40 pr-12 pb-20 pt-24"
      glowColors={{
        top: "bg-blue-950/20",
        bottom: "bg-indigo-950/20",
      }}
    >
      {children}
    </BaseLayout>
  );
}
