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

export const AdminSidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    {
      icon: <LayoutDashboard size={22} />,
      label: "Vue d'ensemble",
      href: "/admin",
      active: pathname === "/admin",
    },
    {
      icon: <ShieldAlert size={22} />,
      label: "Modération",
      href: "/admin/moderation",
      active: pathname === "/admin/moderation",
    },
    {
      icon: <Users size={22} />,
      label: "Utilisateurs",
      href: "/admin/users",
      active: pathname === "/admin/users",
    },
    {
      icon: <Settings size={22} />,
      label: "Paramètres",
      href: "/admin/settings",
      active: pathname === "/admin/settings",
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

        <div className="flex flex-col gap-6 w-full px-4">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              aria-label={item.label}
              className={`flex items-center gap-4 p-2 rounded-full cursor-pointer transition-all ${item.active ? "bg-white/10 text-white font-black" : "text-white/40 hover:bg-white/5 hover:text-white"}`}
            >
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] font-black uppercase tracking-widest overflow-hidden whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 w-full px-4 shrink-0">
          <div
            className={`flex items-center gap-3 p-2 w-full rounded-full hover:bg-red-500/10 cursor-pointer transition-all ${isExpanded ? "justify-start pl-3" : "justify-center"}`}
          >
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center font-black text-red-500 border border-red-500/10 shrink-0">
              A
            </div>
            {isExpanded && (
              <div className="flex flex-col overflow-hidden">
                <p className="text-[10px] font-black text-white uppercase tracking-tighter">
                  Alain Admin
                </p>
                <p className="text-[8px] font-bold text-red-500/60 tracking-widest">
                  MODÉRATEUR
                </p>
              </div>
            )}
          </div>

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
