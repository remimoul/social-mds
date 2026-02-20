"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  Mail,
  Plus,
  Search,
  Settings,
  User,
  Wifi,
  WifiOff,
  Zap,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import { SidebarItem } from "./ui/SidebarItem";
import { SidebarProfile } from "./ui/SidebarProfile";

const LeftSidebar = ({
  isExpanded,
  setIsExpanded,
}: {
  isExpanded: boolean;
  setIsExpanded: (v: boolean) => void;
}) => {
  const pathname = usePathname();
  const { openCreateScoop, isMobileMenuOpen, setIsMobileMenuOpen } = useModal();
  const { user: currentUser, isMdsWifi, setWifiStatus } = useAuth();

  const dashboardHref = currentUser?.type === "ADMIN" ? "/admin" : "/dashboard";

  const menuItems = [
    { icon: <Home size={22} />, label: "Accueil", href: "/feed" },
    { icon: <Search size={22} />, label: "Explorer", href: "/explore" },
    { icon: <Calendar size={22} />, label: "Événements", href: "/events" },
    {
      icon: <LayoutDashboard size={22} />,
      label: "Dashboard",
      href: dashboardHref,
    },
    {
      icon: <Bell size={22} />,
      label: "Notifications",
      href: "/notifications",
    },
    { icon: <Mail size={22} />, label: "Messages", href: "/messages" },
    {
      icon: <User size={22} />,
      label: "Profil",
      href: currentUser ? `/profile/${currentUser.handle}` : "/profile",
    },
    { icon: <Settings size={22} />, label: "Réglages", href: "/settings" },
  ];

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="h-full flex flex-col glass-card lg:rounded-r-[40px] border-l-0 border-white/10 shadow-2xl pointer-events-auto relative overflow-hidden">
      <div className="shrink-0 pt-8 pb-6 flex justify-between items-center px-6 lg:justify-center">
        <Link href="/" onClick={() => mobile && setIsMobileMenuOpen(false)} className="block hover:scale-110 transition-transform">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl">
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

      <nav className="flex-1 min-h-0 flex flex-col gap-1 w-full px-3 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            active={
              pathname === item.href ||
              (item.href === "/feed" && pathname === "/")
            }
            isExpanded={mobile ? true : isExpanded}
            onClick={() => mobile && setIsMobileMenuOpen(false)}
          />
        ))}
      </nav>

      <div className="shrink-0 flex flex-col items-center gap-4 w-full px-3 pt-4 pb-6 border-t border-white/5">
        {currentUser && (
          <Link href={`/profile/${currentUser.handle}`} className="w-full">
            <SidebarProfile {...currentUser} isExpanded={mobile ? true : isExpanded} />
          </Link>
        )}

        <button
          onClick={() => {
            openCreateScoop();
            if (mobile) setIsMobileMenuOpen(false);
          }}
          aria-label="Créer un nouveau scoop"
          className={`h-12 rounded-full bg-blue-600 text-white shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center justify-center ${mobile || isExpanded ? 'w-full gap-3 px-6' : 'w-12'}`}
          type="button"
        >
          <Plus size={24} />
          {(mobile || isExpanded) && <span className="font-black uppercase tracking-widest text-xs">Créer un Scoop</span>}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setWifiStatus(!isMdsWifi)}
            aria-label={
              isMdsWifi ? "WiFi MDS Connecté" : "WiFi MDS Déconnecté"
            }
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${isMdsWifi ? "text-green-500 bg-green-500/10" : "text-white/20 hover:bg-white/5"}`}
            type="button"
          >
            {isMdsWifi ? <Wifi size={20} /> : <WifiOff size={20} />}
          </button>
          {!mobile && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? "Réduire" : "Agrandir"}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white/20 hover:bg-white/5 hover:text-white transition-colors"
            >
              {isExpanded ? (
                <ChevronLeft size={20} />
              ) : (
                <ChevronRight size={20} />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 flex flex-col items-end z-50 pointer-events-none pr-8">
        <motion.nav
          animate={{ width: isExpanded ? 240 : 80 }}
          className="h-full pointer-events-auto"
        >
          <SidebarContent />
        </motion.nav>
      </aside>

      {/* --- MOBILE DRAWER (Burger Menu) --- */}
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

export default LeftSidebar;
