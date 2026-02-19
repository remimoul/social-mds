"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Search, Bell, Mail, User, Settings,
  MessageSquare, Heart, Share2, Plus, Zap,
  ChevronUp, TrendingUp, Calendar, Trophy,
  ChevronLeft, ChevronRight, MoreHorizontal,
  Repeat2, BarChart3, MapPin, Image as ImageIcon, Smile,
  LayoutGrid, RefreshCw
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// --- Types & Data ---
type Scoop = { id: string; user: any; content: string; time: string; stats: any; campus: string; image?: string };

const SCOOPS: Scoop[] = [
  { id: "1", user: { name: "Maxime", handle: "max_digital", avatar: "M", role: "B3 Digital" }, content: "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️", time: "2m", stats: { comments: 12, likes: 48, shares: 5, views: "1.2k" }, campus: "Paris" },
  { id: "2", user: { name: "Sophie", handle: "sophie_dev", avatar: "S", role: "M1 Tech" }, content: "Le TP sur les micro-services m'a achevée... Quelqu'un a compris comment marche l'orchestration Kubernetes ? 🤡 #MDS #TechLife", image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000", time: "15m", stats: { comments: 45, likes: 89, shares: 12, views: "3.4k" }, campus: "Lyon" },
  { id: "3", user: { name: "BDE MDS", handle: "bde_official", avatar: "B", role: "Staff" }, content: "ALERTE GALA : Les préventes sont officiellement ouvertes ! Ne dormez pas, ça part trop vite. 🎟️🍻", time: "1h", stats: { comments: 8, likes: 156, shares: 24, views: "10k" }, campus: "Nantes" }
];

const TOPICS = [
  { name: "MDSLife", posts: 1240 },
  { name: "BDE", posts: 856 },
  { name: "Tech", posts: 432 },
  { name: "Jobs", posts: 215 },
  { name: "Soirées", posts: 189 }
];

// --- Components ---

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

const ScoopCard = ({ scoop }: { scoop: Scoop }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 rounded-[2.5rem] border-white/5 hover:bg-white/[0.02] transition-all mb-6">
    <div className="flex gap-4 mb-6">
      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-sm border border-white/10 shadow-lg text-white shrink-0">{scoop.user.avatar}</div>
      <div className="flex-grow">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="font-black text-white text-sm">{scoop.user.name}</span>
            <span className="text-white/30 text-xs">@{scoop.user.handle}</span>
            <span className="text-white/20 text-xs">· {scoop.time}</span>
          </div>
          <button className="text-white/20 hover:text-white"><MoreHorizontal size={16} /></button>
        </div>
        <p className="text-white/90 text-lg leading-relaxed font-medium italic mb-4">&ldquo;{scoop.content}&rdquo;</p>
        {scoop.image && (
          <div className="rounded-2xl overflow-hidden mb-4 border border-white/10 shadow-2xl">
            <img src={scoop.image} className="w-full h-auto object-cover" alt="Content" />
          </div>
        )}
        <div className="flex justify-between items-center max-w-md text-white/30">
          <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group"><MessageSquare size={18} /><span className="text-xs font-black">{scoop.stats.comments}</span></button>
          <button className="flex items-center gap-2 hover:text-green-400 transition-colors group"><Repeat2 size={18} /><span className="text-xs font-black">{scoop.stats.shares}</span></button>
          <button className="flex items-center gap-2 hover:text-pink-500 transition-colors group"><Heart size={18} /><span className="text-xs font-black">{scoop.stats.likes}</span></button>
          <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group"><BarChart3 size={18} /><span className="text-xs font-black">{scoop.stats.views}</span></button>
          <button className="hover:text-white transition-colors"><Share2 size={18} /></button>
        </div>
      </div>
    </div>
  </motion.div>
);

const RightSidebar = () => (
  <aside className="fixed right-0 top-0 bottom-0 w-[350px] hidden xl:flex flex-col py-10 px-8 gap-6 z-50">
    <div className="relative group">
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" size={18} />
      <input type="text" placeholder="Recherche..." className="glass-input w-full rounded-full py-4 pl-14 pr-6 text-sm text-white placeholder:text-white/20 outline-none" />
    </div>
    <div className="glass-card p-6 rounded-3xl border-white/5 space-y-6">
      <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Sujets Brûlants</h2>
      <div className="space-y-4">
        {TOPICS.map((trend) => (
          <div key={trend.name} className="group cursor-pointer">
            <div className="flex justify-between items-center"><p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">#{trend.name}</p><span className="text-[9px] font-black text-white/20">{trend.posts} posts</span></div>
          </div>
        ))}
      </div>
    </div>
    <div className="glass-card p-6 rounded-3xl border-white/5 space-y-4 overflow-hidden">
      <div className="flex items-center gap-2 mb-2"><Calendar className="text-pink-500" size={18} /><h2 className="text-[10px] font-black text-white uppercase tracking-widest">Événements</h2></div>
      <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-white/10"><img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Gala" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><p className="absolute bottom-4 left-4 text-xs font-black text-white uppercase">Gala Annuel 2026</p></div>
    </div>
  </aside>
);

export default function FeedPage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => { setIsRefreshing(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main className="max-w-[650px] mx-auto min-h-screen">
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl px-8 py-8 border-b border-white/5 flex items-center justify-between">
          <h1 className="text-xl font-black tracking-[0.3em] uppercase text-center">Community Hub</h1>
          <button onClick={handleRefresh} className={`p-2.5 rounded-full glass-card border-white/10 text-white/40 hover:text-white transition-all ${isRefreshing ? "animate-spin" : ""}`}><RefreshCw size={16} /></button>
        </header>

        <div className="px-4 py-2">
          {/* Compact Glass Pill Compose Area */}
          <motion.div 
            layout
            className={`glass-card mb-8 overflow-hidden transition-all duration-500 mx-auto ${isTyping ? "rounded-[2rem] p-6 max-w-xl" : "rounded-full p-3 px-5 max-w-lg hover:bg-white/5"}`}
          >
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white text-[10px] shrink-0 border border-white/10 shadow-lg">R</div>
              <div className="flex-grow">
                <textarea 
                  ref={textareaRef}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onFocus={() => setIsTyping(true)}
                  placeholder="Un scoop ?" 
                  className={`w-full bg-transparent text-white placeholder:text-white/20 outline-none resize-none transition-all duration-300 ${isTyping ? "text-base min-h-[80px] mt-2" : "text-sm min-h-[20px] pt-1 cursor-pointer"}`} 
                />
                
                <AnimatePresence>
                  {isTyping && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between pt-4 border-t border-white/5 mt-3"
                    >
                      <div className="flex gap-4 text-white/20">
                        <ImageIcon size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />
                        <Smile size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />
                        <MapPin size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => { setIsTyping(false); setContent(""); }} 
                          className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white"
                        >
                          Fermer
                        </button>
                        <button 
                          disabled={!content.trim()}
                          className={`px-5 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest transition-all ${content.trim() ? "bg-white text-black shadow-xl" : "bg-white/5 text-white/10 cursor-not-allowed"}`}
                        >
                          Publier
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {SCOOPS.map((scoop) => (<ScoopCard key={scoop.id} scoop={scoop} />))}
          </div>

          <div className="py-8 text-center opacity-20">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-black uppercase tracking-[0.5em]">Fin de transmission</p>
          </div>
        </div>
      </main>

      <RightSidebar />

      <AnimatePresence>
        {showScroll && (
          <motion.button initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-10 right-10 xl:right-[380px] w-14 h-14 rounded-full glass-card border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-50 shadow-2xl active:scale-90"><ChevronUp size={28} /></motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
