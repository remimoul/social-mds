"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Search, Bell, User, Plus, Zap, ChevronLeft, ChevronRight 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LeftSidebar = ({ isExpanded, setIsExpanded }: { isExpanded: boolean, setIsExpanded: (v: boolean) => void }) => {
  const pathname = usePathname();
  
  const menuItems = [
    { icon: <Home size={22} />, label: "Accueil", href: "/feed", active: pathname === "/feed" },
    { icon: <Search size={22} />, label: "Explorer", href: "#", active: false },
    { icon: <Bell size={22} />, label: "Alertes", href: "#", active: false },
    { icon: <User size={22} />, label: "Profil", href: "/dashboard", active: pathname === "/dashboard" },
  ];

  return (
    <aside className="fixed left-8 top-0 bottom-0 flex items-center z-[200] pointer-events-none">
      <motion.nav 
        animate={{ width: isExpanded ? 240 : 80 }}
        className="h-fit max-h-[90vh] py-10 glass-card rounded-[40px] border-white/10 shadow-2xl flex flex-col items-center overflow-hidden pointer-events-auto"
      >
        <Link href="/" className="mb-12 hover:scale-110 transition-transform shrink-0">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
            <Zap className="text-[#020617] fill-current" size={24} />
          </div>
        </Link>

        <div className="flex flex-col gap-6 w-full px-4">
          {menuItems.map((item, i) => (
            <Link 
              key={i} 
              href={item.href}
              className={`flex items-center gap-4 p-2 rounded-full cursor-pointer transition-all ${item.active ? "bg-white/10 text-white font-black" : "text-white/40 hover:bg-white/5"}`}
            >
              <div className="w-10 h-10 flex items-center justify-center shrink-0">{item.icon}</div>
              {isExpanded && (
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap overflow-hidden"
                >
                  {item.label}
                </motion.span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 w-full px-4 shrink-0">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 rounded-full blur-md opacity-20 group-hover:opacity-60 transition-opacity animate-pulse" />
            <button className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg hover:scale-110 hover:rotate-90 transition-all duration-500 group-active:scale-95">
              <Plus size={28} strokeWidth={3} />
            </button>
          </div>

          <div className={`flex items-center gap-3 p-2 w-full rounded-full hover:bg-white/5 cursor-pointer transition-all ${isExpanded ? "justify-start pl-3" : "justify-center"}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white border border-white/10 shrink-0">R</div>
            {isExpanded && (
              <div className="flex flex-col overflow-hidden">
                <p className="text-[10px] font-black text-white uppercase tracking-tighter truncate">Rémi Moul</p>
                <p className="text-[8px] font-bold text-white/30 truncate">remi.m@mds.fr</p>
              </div>
            )}
          </div>

          <button onClick={() => setIsExpanded(!isExpanded)} className="w-10 h-10 flex items-center justify-center text-white/20 hover:text-white transition-colors cursor-pointer">
            {isExpanded ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
          </button>
        </div>
      </motion.nav>
    </aside>
  );
};

export default LeftSidebar;