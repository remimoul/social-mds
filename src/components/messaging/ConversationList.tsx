"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { MOCK_USERS, MOCK_CONVERSATIONS } from "@/lib/mock-data";

export const ConversationList = ({ 
  selectedId, 
  onSelect 
}: { 
  selectedId: string, 
  onSelect: (id: string) => void 
}) => {
  return (
    <div className="w-[350px] flex flex-col border-r border-white/5 bg-white/[0.01]">
      <div className="p-6 border-b border-white/5">
        <h2 className="text-xl font-black uppercase tracking-widest mb-6">Messages</h2>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="w-full bg-white/5 border border-white/5 rounded-full py-3 pl-12 pr-6 text-xs text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
      </div>
      
      <div className="flex-grow overflow-y-auto custom-scrollbar">
        {MOCK_CONVERSATIONS.map((conv) => {
          const user = MOCK_USERS[conv.userId as keyof typeof MOCK_USERS];
          const isActive = selectedId === conv.id;
          
          return (
            <motion.div
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              initial={false}
              animate={{ 
                backgroundColor: isActive ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0)" 
              }}
              whileHover={{ backgroundColor: isActive ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.03)" }}
              className={`p-4 flex gap-4 cursor-pointer relative border-b border-white/[0.02] transition-colors ${
                isActive ? "z-10" : ""
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                />
              )}
              
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white shrink-0 border border-white/10 shadow-lg group-hover:scale-105 transition-transform">
                {user.avatar}
              </div>
              
              <div className="flex-grow overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs uppercase tracking-tighter truncate transition-colors ${isActive ? "font-black text-white" : "font-bold text-white/60"}`}>
                    {user.name}
                  </span>
                  <span className="text-[9px] text-white/20 font-bold">{conv.time}</span>
                </div>
                <p className={`text-[11px] truncate transition-colors ${conv.unread > 0 || isActive ? "text-white/80" : "text-white/30"}`}>
                  {conv.lastMessage}
                </p>
              </div>
              
              {conv.unread > 0 && !isActive && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-[9px] font-black text-white shadow-lg border border-[#020617]">
                  {conv.unread}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
