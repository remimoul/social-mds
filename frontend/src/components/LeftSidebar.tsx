"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  User,
  Wifi,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import { useToast } from "@/context/ToastContext";
import { useMessaging } from "@/hooks/useMessaging";
import { cn } from "@/lib/utils";
import { ConfirmModal } from "./ui/ConfirmModal";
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
  const { isMobileMenuOpen, setIsMobileMenuOpen, openCreateScoop } = useModal();
  const { user: currentUser, isMdsWifi, setWifiStatus, logout } = useAuth();
  const { conversations: chatConversations } = useMessaging();
  const { showToast } = useToast();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Calculate Badge Counts
  const unreadMessagesCount = chatConversations.filter(
    (c) => c.lastMessage && !c.lastMessage.isRead && c.lastMessage.senderId !== currentUser?.id,
  ).length;
  const unreadNotificationsCount = 3; // Simulated count

  const handleLogout = () => {
    setIsLogoutModalOpen(true);
  };

  const confirmLogout = () => {
    showToast("Déconnexion réussie.", "info");
    logout();
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    setIsLogoutModalOpen(false);
  };

  const handleWifiToggle = () => {
    const newStatus = !isMdsWifi;
    setWifiStatus(newStatus);
    showToast(
      newStatus
        ? "Connecté au WiFi MDS. Tu peux maintenant publier !"
        : "Hors réseau MDS. Publication restreinte.",
      newStatus ? "success" : "info",
    );
  };

  const dashboardHref = currentUser?.role === "ADMIN" ? "/admin" : "/dashboard";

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
    <div
      className={cn(
        "h-full flex flex-col sidebar-glass lg:rounded-r-[40px] pointer-events-auto relative",
        currentUser?.role === "VIP" && "vip-sidebar-premium",
      )}
    >
      <div className="shrink-0 pt-10 pb-8 flex justify-between items-center px-6 lg:px-10">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            onClick={() => mobile && setIsMobileMenuOpen(false)}
            className="block group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-[0_10px_20px_-5px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-all duration-300">
              <Zap className="text-[#020617] fill-current" size={24} />
            </div>
          </Link>
          <button
            onClick={() => {
              openCreateScoop();
              if (mobile) setIsMobileMenuOpen(false);
            }}
            aria-label="Créer un nouveau scoop"
            className="w-6 h-6 rounded-full bg-blue-600 text-white shadow-[0_5px_15px_rgba(37,99,235,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center shrink-0 border border-white/20"
            type="button"
          >
            <Plus size={14} strokeWidth={3} />
          </button>
        </div>
        {mobile && (
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-white/20 hover:text-white"
          >
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex-1 min-h-0 flex flex-col gap-1 w-full px-4 overflow-y-auto no-scrollbar overflow-x-hidden">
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
            badgeCount={
              item.label === "Notifications"
                ? unreadNotificationsCount
                : item.label === "Messages"
                  ? unreadMessagesCount
                  : undefined
            }
            isVip={currentUser?.role === "VIP"}
          />
        ))}

        <SidebarItem
          icon={<LogOut size={22} />}
          label="Déconnexion"
          href="#"
          active={false}
          isExpanded={mobile ? true : isExpanded}
          variant="danger"
          onClick={handleLogout}
          className="mt-6 opacity-60 hover:opacity-100"
        />
      </nav>

      <div className="shrink-0 flex flex-col items-center gap-6 w-full px-4 pt-6 pb-10 border-t border-white/5">
        {currentUser && (
          <Link href={`/profile/${currentUser.handle}`} className="w-full">
            <SidebarProfile
              name={currentUser.displayName}
              email={currentUser.email}
              avatar={currentUser.avatarUrl || currentUser.displayName[0]}
              type={currentUser.role}
              isExpanded={mobile ? true : isExpanded}
            />
          </Link>
        )}

        <div className="flex items-center justify-center w-full px-2">
          <button
            onClick={handleWifiToggle}
            aria-label={isMdsWifi ? "WiFi MDS Connecté" : "WiFi MDS Déconnecté"}
            className={cn(
              "w-full h-12 flex items-center justify-center gap-3 rounded-2xl transition-all duration-300",
              isMdsWifi
                ? "text-green-400 bg-green-500/10 border border-green-500/20 shadow-[inset_0_0_15px_rgba(34,197,94,0.1)]"
                : "text-muted hover:bg-white/5 border border-white/5",
            )}
            type="button"
          >
            {isMdsWifi ? <Wifi size={18} /> : <WifiOff size={18} />}
            {isExpanded && (
              <span className="text-[10px] font-black uppercase tracking-widest">
                {isMdsWifi ? "Connecté MDS" : "Mode Lecteur"}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <ConfirmModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={confirmLogout}
        title="Se déconnecter ?"
        description="Voulez-vous vraiment quitter votre session Pulse ?"
      />

      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 flex flex-col items-end z-50 pointer-events-none pr-8">
        <motion.nav
          animate={{
            width: isExpanded
              ? "var(--sidebar-expanded-width)"
              : "var(--sidebar-collapsed-width)",
          }}
          className="h-full pointer-events-auto relative"
        >
          <SidebarContent />

          {/* Floating Toggle Button */}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -right-5 top-[15%] w-10 h-10 rounded-full toggle-button-3d flex items-center justify-center z-[60] active:scale-90 transition-all border-4 border-[#0a0e1a] cursor-pointer"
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

      {/* --- MOBILE DRAWER --- */}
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
