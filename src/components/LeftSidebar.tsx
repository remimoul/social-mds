"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Search, Bell, Mail, User, Settings, Plus, Zap, ChevronLeft, ChevronRight 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LeftSidebar = ({ isExpanded, setIsExpanded }: { isExpanded: boolean, setIsExpanded: (v: boolean) => void }) => {
  const menuItems = [
    { icon: <Home size={22} />, label: "Accueil", active: true },
    { icon: <Search size={22} />, label: "Explorer" },
    { icon: <Bell size={22} />, label: "Notifications" },
    { icon: <Mail size={22} />, label: "Messages" },
    { icon: <User size={22} />, label: "Profil" },
    { icon: <Settings size={22} />, label: "Réglages" },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 flex flex-col items-end z-50 pointer-events-none pr-8">
      <motion.nav animate={{ width: isExpanded ? 240 : 80 }} className="h-full flex flex-col items-center py-10 glass-card rounded-r-[40px] border-l-0 border-white/10 shadow-2xl pointer-events-auto relative overflow-hidden">
        <Link href="/" className="mb-12 hover:scale-110 transition-transform"><div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl"><Zap className="text-[#020617] fill-current" size={24} /></div></Link>
        <nav className="flex flex-col gap-4 w-full px-4">
          {menuItems.map((item, i) => (
            <div key={i} className={`flex items-center gap-4 p-3 rounded-full cursor-pointer transition-all ${item.active ? "bg-white/10 text-white font-black" : "text-white/40 hover:bg-white/5 hover:text-white"}`}>
              <div className="w-10 h-10 flex items-center justify-center shrink-0">{item.icon}</div>
              {isExpanded && <span className="text-xs uppercase tracking-widest overflow-hidden">{item.label}</span>}
            </div>
          ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-6 w-full px-4">
          <div className={`flex items-center gap-3 p-3 w-full rounded-full hover:bg-white/5 cursor-pointer transition-all ${isExpanded ? "justify-start" : "justify-center"}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-white shadow-lg shrink-0 border border-white/10">R</div>
            {isExpanded && (<div className="flex flex-col overflow-hidden"><p className="text-[11px] font-black text-white uppercase tracking-tighter truncate">Rémi Moul</p><p className="text-[9px] font-bold text-white/30 truncate">remi.m@mds.fr</p></div>)}
          </div>
          <button className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform"><Plus size={24} /></button>
          <button onClick={() => setIsExpanded(!isExpanded)} className="w-10 h-10 flex items-center justify-center text-white/20 hover:text-white transition-colors">{isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}</button>
        </div>
      </motion.nav>
    </aside>
  );
};

export default LeftSidebar;
