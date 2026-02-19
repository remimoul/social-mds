"use client";

import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SidebarItem } from "./ui/SidebarItem";
import { SidebarProfile } from "./ui/SidebarProfile";

export const AdminSidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    {
      icon: <LayoutDashboard size={22} />,
      label: "Vue d'ensemble",
      href: "/admin",
    },
    {
      icon: <ShieldAlert size={22} />,
      label: "Modération",
      href: "/admin/moderation",
    },
    {
      icon: <Users size={22} />,
      label: "Utilisateurs",
      href: "/admin/users",
    },
    {
      icon: <Settings size={22} />,
      label: "Paramètres",
      href: "/admin/settings",
    },
  ];

  return (
    <aside className="fixed left-8 top-0 bottom-0 flex items-center z-[100] pointer-events-none">
      <motion.nav
        animate={{ width: isExpanded ? 240 : 80 }}
        className="h-fit max-h-[90vh] py-10 glass-card rounded-[40px] border-white/10 shadow-2xl flex flex-col items-center overflow-hidden pointer-events-auto"
      >
        <Link
          href="/"
          className="mb-12 hover:scale-110 transition-transform shrink-0"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
            <Zap className="text-[#020617] fill-current" size={24} />
          </div>
        </Link>

        <div className="flex flex-col gap-6 w-full px-4 flex-1">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.href}
              {...item}
              active={pathname === item.href}
              isExpanded={isExpanded}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 w-full px-4 shrink-0">
          <SidebarProfile
            name="Alain Admin"
            email="alain.a@mds.fr"
            avatar="A"
            role="MODÉRATEUR"
            type="ADMIN"
            isExpanded={isExpanded}
            variant="admin"
          />

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={
              isExpanded
                ? "Réduire la barre latérale"
                : "Agrandir la barre latérale"
            }
            className="w-10 h-10 flex items-center justify-center text-white/20 hover:text-white transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <ChevronLeft size={24} />
            ) : (
              <ChevronRight size={24} />
            )}
          </button>
        </div>
      </motion.nav>
    </aside>
  );
};
