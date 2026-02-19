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
import { RoleBadge } from "./ui/RoleBadge";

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
    {
      icon: <Home size={22} />,
      label: "Accueil",
      href: "/feed",
      active: pathname === "/" || pathname === "/feed",
    },
    {
      icon: <Search size={22} />,
      label: "Explorer",
      href: "/explore",
      active: pathname === "/explore",
    },
    {
      icon: <Calendar size={22} />,
      label: "Événements",
      href: "/events",
      active: pathname === "/events",
    },
    {
      icon: <LayoutDashboard size={22} />,
      label: "Dashboard",
      href: dashboardHref,
      active: pathname === dashboardHref,
    },
    {
      icon: <Bell size={22} />,
      label: "Notifications",
      href: "/notifications",
      active: pathname === "/notifications",
    },
    {
      icon: <Mail size={22} />,
      label: "Messages",
      href: "/messages",
      active: pathname === "/messages",
    },
    {
      icon: <User size={22} />,
      label: "Profil",
      href: "/profile",
      active: pathname === "/profile",
    },
    {
      icon: <Settings size={22} />,
      label: "Réglages",
      href: "/settings",
      active: pathname === "/settings",
    },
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
        <nav className="flex-1 min-h-0 flex flex-col gap-1 w-full px-3 overflow-y-auto">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              aria-label={item.label}
              className={`flex items-center gap-3 rounded-full cursor-pointer transition-all min-h-[44px] px-3 ${item.active ? "bg-white/10 text-white font-black" : "text-white/40 hover:bg-white/5 hover:text-white"}`}
            >
              <div className="w-10 h-10 flex items-center justify-center shrink-0 rounded-full">
                {item.icon}
              </div>
              {isExpanded && (
                <span className="text-xs uppercase tracking-widest overflow-hidden truncate">
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="shrink-0 flex flex-col items-center gap-4 w-full px-3 pt-4 pb-6">
          <div
            className={`flex items-center gap-3 min-h-[44px] w-full rounded-full hover:bg-white/5 cursor-pointer transition-all px-3 ${isExpanded ? "justify-start" : "justify-center"}`}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-white shadow-lg shrink-0 border border-white/10">
              {currentUser?.avatar || "R"}
            </div>
            {isExpanded && (
              <div className="flex flex-col overflow-hidden min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[11px] font-black text-white uppercase tracking-tighter truncate">
                    {currentUser?.name || "User"}
                  </p>
                  {currentUser && (
                    <RoleBadge
                      role={currentUser.type}
                      showIcon={false}
                      className="px-1 py-0 scale-75 origin-left"
                    />
                  )}
                </div>
                <p className="text-[9px] font-bold text-white/30 truncate">
                  {currentUser?.email || "user@mds.fr"}
                </p>
              </div>
            )}
          </div>
          <button
            onClick={openCreateScoop}
            aria-label="Créer un nouveau scoop"
            className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform shrink-0"
            type="button"
          >
            <Plus size={24} />
          </button>
          <button
            onClick={() => setWifiStatus(!isMdsWifi)}
            aria-label={
              isMdsWifi
                ? "Désactiver simulation WiFi MDS"
                : "Activer simulation WiFi MDS"
            }
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all shrink-0 ${isMdsWifi ? "text-green-500 bg-green-500/10" : "text-white/20 hover:bg-white/5"}`}
            title={isMdsWifi ? "WiFi MDS Connecté" : "WiFi MDS Déconnecté"}
            type="button"
          >
            {isMdsWifi ? <Wifi size={20} /> : <WifiOff size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={
              isExpanded
                ? "Réduire la barre latérale"
                : "Agrandir la barre latérale"
            }
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/20 hover:bg-white/5 hover:text-white transition-colors shrink-0"
          >
            {isExpanded ? (
              <ChevronLeft size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </button>
        </div>
      </motion.nav>
    </aside>
  );
};

export default LeftSidebar;
