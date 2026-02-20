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
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";
import { SidebarItem } from "./ui/SidebarItem";
import { SidebarProfile } from "./ui/SidebarProfile";
import { ThemeToggle } from "./ThemeToggle";
import { ConfirmModal } from "./ui/ConfirmModal";

export const AdminSidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useModal();
  const { logout } = useAuth();
  const { showToast } = useToast();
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

  const handleLogout = () => {
    setIsLogoutModalOpen(true);
  };

  const confirmLogout = () => {
    showToast("Session admin terminée.", "info");
    logout();
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    setIsLogoutModalOpen(false);
  };

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="h-full flex flex-col glass-card lg:rounded-r-[40px] border-l-0 border-foreground/10 shadow-2xl pointer-events-auto relative overflow-hidden bg-background/95 backdrop-blur-3xl">
      <div className="shrink-0 pt-8 pb-6 flex justify-between items-center px-6 lg:justify-center">
        <Link
          href="/"
          onClick={() => mobile && setIsMobileMenuOpen(false)}
          className="hover:scale-110 transition-transform shrink-0"
        >
          <div className="w-12 h-12 bg-foreground rounded-2xl flex items-center justify-center shadow-xl">
            <Zap className="text-background fill-current" size={24} />
          </div>
        </Link>
        {mobile && (
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-foreground"
          >
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex-1 min-h-0 flex flex-col gap-1 w-full px-3 overflow-y-auto no-scrollbar overflow-x-hidden pt-4">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            active={pathname === item.href}
            isExpanded={mobile ? true : isExpanded}
            onClick={() => mobile && setIsMobileMenuOpen(false)}
          />
        ))}
        
        <SidebarItem 
          icon={<LogOut size={22} />}
          label="Quitter l'Admin"
          href="#"
          active={false}
          isExpanded={mobile ? true : isExpanded}
          variant="danger"
          onClick={handleLogout}
          className="mt-4"
        />
      </nav>

      <div className="shrink-0 flex flex-col items-center gap-4 w-full px-3 pt-4 pb-6 border-t border-foreground/10">
        <div className="flex justify-center w-full">
          <ThemeToggle compact />
        </div>
        <SidebarProfile
          name="Alain Admin"
          email="alain.a@mds.fr"
          avatar="A"
          role="MODÉRATEUR"
          type="ADMIN"
          isExpanded={mobile ? true : isExpanded}
          variant="admin"
        />
      </div>
    </div>
  );

  return (
    <>
      <ConfirmModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={confirmLogout}
        title="Fermer la session Admin ?"
        description="Vous allez être redirigé vers la page d'accueil."
        confirmText="Déconnexion"
        variant="danger"
      />

      {/* --- DESKTOP ADMIN SIDEBAR --- */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 flex flex-col items-end z-50 pointer-events-none pr-8">
        <motion.nav
          animate={{ width: isExpanded ? "var(--sidebar-expanded-width)" : "var(--sidebar-collapsed-width)" }}
          className="h-full pointer-events-auto relative"
        >
          <SidebarContent />
          
          {/* Floating Toggle Button */}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -right-5 top-[15%] w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center shadow-xl z-[60] hover:scale-110 active:scale-90 transition-all border-4 border-background cursor-pointer"
            aria-label={isExpanded ? "Réduire" : "Agrandir"}
          >
            {isExpanded ? (
              <ChevronLeft size={20} strokeWidth={3} />
            ) : (
              <ChevronRight size={20} strokeWidth={3} />
            )}
          </button>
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
