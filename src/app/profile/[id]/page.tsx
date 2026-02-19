"use client";

import { LeftSidebar } from "@/components/LeftSidebar";
import { MOCK_USERS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Calendar, Award } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const params = useParams();
  const id = params.id as string;
  const user = MOCK_USERS[id as keyof typeof MOCK_USERS];

  if (!user) {
    return (
      <div className="h-screen bg-[#020617] flex items-center justify-center text-white/20 uppercase tracking-[0.5em] text-[10px]">
        Utilisateur non trouvé
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <motion.main 
        initial={false}
        animate={{ marginLeft: isExpanded ? 240 : 80 }}
        className="flex-grow flex flex-col items-center py-20 px-8"
      >
        <div className="max-w-2xl w-full">
          {/* Profile Header */}
          <div className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden mb-8">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
            
            <div className="relative z-10 flex flex-col items-center sm:items-start sm:flex-row gap-8 pt-12">
              <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-4xl text-white shadow-2xl border-4 border-[#020617]">
                {user.avatar}
              </div>
              
              <div className="flex-grow text-center sm:text-left pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                  <h1 className="text-3xl font-black uppercase tracking-tighter">{user.name}</h1>
                  <span className="px-4 py-1 rounded-full bg-white/10 text-[10px] font-black uppercase tracking-widest text-white/60 self-center sm:self-auto border border-white/5">
                    {user.role}
                  </span>
                </div>
                <p className="text-white/40 text-sm mb-6 font-medium italic">@{user.handle}</p>
                <p className="text-white/80 leading-relaxed max-w-md mb-8">{user.bio}</p>
                
                <div className="flex flex-wrap justify-center sm:justify-start gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
                  <div className="flex items-center gap-2"><MapPin size={14} className="text-blue-500" /> MDS Paris</div>
                  <div className="flex items-center gap-2"><Calendar size={14} className="text-purple-500" /> Inscrit en 2024</div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-white/5 flex gap-4">
              <Link 
                href={`/messages?userId=${user.id}`}
                className="flex-grow sm:flex-grow-0 px-8 py-4 rounded-2xl bg-white text-slate-900 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] transition-all active:scale-95 shadow-xl"
              >
                <MessageCircle size={18} />
                Envoyer un message
              </Link>
              <button className="p-4 rounded-2xl bg-white/5 text-white/40 hover:text-white border border-white/5 transition-colors">
                <Award size={18} />
              </button>
            </div>
          </div>

          {/* Activity Placeholder */}
          <div className="space-y-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 pl-4">Activités récentes</h2>
            <div className="glass-card p-12 rounded-[2.5rem] border-white/5 text-center">
              <p className="text-white/20 text-xs font-black uppercase tracking-widest">Aucun scoop récent</p>
            </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
