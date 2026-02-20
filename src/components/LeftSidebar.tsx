"use client";

import { motion } from "framer-motion";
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
  const { openCreateScoop } = useModal();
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

  return (
    <aside className="fixed left-0 top-0 bottom-0 flex flex-col items-end z-50 pointer-events-none pr-8">
      <motion.nav
        animate={{ width: isExpanded ? 240 : 80 }}
        className="h-full flex flex-col glass-card rounded-r-[40px] border-l-0 border-white/10 shadow-2xl pointer-events-auto relative overflow-hidden"
      >
        <div className="shrink-0 pt-8 pb-6 flex justify-center">
          <Link href="/" className="block hover:scale-110 transition-transform">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl">
              <Zap className="text-[#020617] fill-current" size={24} />
            </div>
          </Link>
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
              isExpanded={isExpanded}
            />
          ))}
        </nav>

        <div className="shrink-0 flex flex-col items-center gap-4 w-full px-3 pt-4 pb-6 border-t border-white/5">
          {currentUser && (
            <Link href={`/profile/${currentUser.handle}`} className="w-full">
              <SidebarProfile {...currentUser} isExpanded={isExpanded} />
            </Link>
          )}

          <button
            onClick={openCreateScoop}
            aria-label="Créer un nouveau scoop"
            className="w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center justify-center"
            type="button"
          >
            <Plus size={24} />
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
          </div>
        </div>
      </motion.nav>
    </aside>
  );
};

export default LeftSidebar;
