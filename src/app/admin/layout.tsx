"use client";

import { AdminSidebar } from "@/components/AdminSidebar";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div 
          animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }} 
          transition={{ duration: 15, repeat: Infinity }} 
          className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-950/20 blur-[140px] rounded-full" 
        />
        <motion.div 
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1.1, 1, 1.1] }} 
          transition={{ duration: 12, repeat: Infinity }} 
          className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-indigo-950/20 blur-[140px] rounded-full" 
        />
      </div>

      <AdminSidebar />

      <main className="transition-all duration-500 min-h-screen">
        {children}
      </main>
    </div>
  );
}
