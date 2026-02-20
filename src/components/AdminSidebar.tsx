"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Users,
  Zap,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import { SidebarItem } from "./ui/SidebarItem";
import { SidebarProfile } from "./ui/SidebarProfile";

export const AdminSidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useModal();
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

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="h-full lg:h-fit lg:max-h-[90vh] py-10 glass-card lg:rounded-[40px] border-white/10 shadow-2xl flex flex-col items-center overflow-hidden pointer-events-auto">
      <div className="w-full flex justify-between items-center px-8 mb-12 lg:justify-center lg:px-0">
        <Link
          href="/"
          onClick={() => mobile && setIsMobileMenuOpen(false)}
          className="hover:scale-110 transition-transform shrink-0"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
            <Zap className="text-[#020617] fill-current" size={24} />
          </div>
        </Link>
        {mobile && (
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-white/20 hover:text-white"
          >
            <X size={24} />
          </button>
        )}
      </div>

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
            type="ADMIN"
            isExpanded={isExpanded}
            variant="admin"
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
          isExpanded={mobile ? true : isExpanded}
          variant="admin"
        />

        {!mobile && (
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
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* --- DESKTOP ADMIN SIDEBAR --- */}
      <aside className="hidden lg:flex fixed left-8 top-0 bottom-0 items-center z-[100] pointer-events-none">
        <motion.nav
          animate={{ width: isExpanded ? 240 : 80 }}
          className="h-fit pointer-events-auto"
        >
          <SidebarContent />
        </motion.nav>
      </aside>

      {/* --- MOBILE ADMIN DRAWER --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] z-[151] lg:hidden"
            >
              <SidebarContent mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
