"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  Mail,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Repeat2,
  Search,
  Settings,
  Share2,
  Smile,
  TrendingUp,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LeftSidebar } from "@/components/LeftSidebar";

// --- Types & Data ---
type Scoop = {
  id: string;
  user: any;
  content: string;
  time: string;
  stats: any;
  campus: string;
  image?: string;
};

const SCOOPS: Scoop[] = [
  {
    id: "1",
    user: {
      id: "maxime",
      name: "Maxime",
      handle: "max_digital",
      avatar: "M",
      role: "B3 Digital",
    },
    content:
      "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️",
    time: "2m",
    stats: { comments: 12, likes: 48, shares: 5, views: "1.2k" },
    campus: "Paris",
  },
  {
    id: "2",
    user: {
      id: "sophie",
      name: "Sophie",
      handle: "sophie_dev",
      avatar: "S",
      role: "M1 Tech",
    },
    content:
      "Le TP sur les micro-services m'a achevée... Quelqu'un a compris comment marche l'orchestration Kubernetes ? 🤡 #MDS #TechLife",
    image:
      "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000",
    time: "15m",
    stats: { comments: 45, likes: 89, shares: 12, views: "3.4k" },
    campus: "Lyon",
  },
  {
    id: "3",
    user: {
      id: "bde",
      name: "BDE MDS",
      handle: "bde_official",
      avatar: "B",
      role: "Staff",
    },
    content:
      "ALERTE GALA : Les préventes sont officiellement ouvertes ! Ne dormez pas, ça part trop vite. 🎟️🍻",
    time: "1h",
    stats: { comments: 8, likes: 156, shares: 24, views: "10k" },
    campus: "Nantes",
  },
];

const TOPICS = [
  { name: "MDSLife", posts: 1240 },
  { name: "BDE", posts: 856 },
  { name: "Tech", posts: 432 },
  { name: "Jobs", posts: 215 },
  { name: "Soirées", posts: 189 },
];

// --- Components ---

const ScoopCard = ({ scoop }: { scoop: Scoop }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass-card p-8 rounded-[2.5rem] border-white/5 hover:bg-white/[0.02] transition-all mb-6 relative overflow-hidden group"
  >
    <div className="flex gap-4 mb-6 relative z-10">
      <Link href={`/profile/${scoop.user.id}`} className="shrink-0 group">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-sm border border-white/10 shadow-lg text-white group-hover:scale-105 transition-transform">
          {scoop.user.avatar}
        </div>
      </Link>
      <div className="flex-grow">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Link href={`/profile/${scoop.user.id}`} className="hover:underline decoration-white/30 underline-offset-4">
              <span className="font-black text-white text-sm">
                {scoop.user.name}
              </span>
            </Link>
            <span className="text-white/30 text-xs">@{scoop.user.handle}</span>
            <span className="text-white/20 text-xs">· {scoop.time}</span>
          </div>
          <button type="button" className="text-white/20 hover:text-white">
            <MoreHorizontal size={16} />
          </button>
        </div>
        <p className="text-white/90 text-lg leading-relaxed font-medium italic mb-4">
          &ldquo;{scoop.content}&rdquo;
        </p>
        {scoop.image && (
          <div className="rounded-2xl overflow-hidden mb-4 border border-white/10 shadow-2xl relative aspect-video">
            <img
              src={scoop.image}
              className="w-full h-full object-cover"
              alt="Content"
            />
          </div>
        )}
        <div className="flex justify-between items-center max-w-md text-white/30">
          <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
            <MessageSquare size={18} />
            <span className="text-sm font-black">{scoop.stats.comments}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-green-400 transition-colors group">
            <Repeat2 size={18} />
            <span className="text-sm font-black">{scoop.stats.shares}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-pink-500 transition-colors group">
            <Heart size={18} />
            <span className="text-sm font-black">{scoop.stats.likes}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
            <BarChart3 size={18} />
            <span className="text-sm font-black">{scoop.stats.views}</span>
          </button>
          <button className="hover:text-white transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-white/10 text-[9px] font-black text-white/60 uppercase bg-white/5 shadow-none h-fit">
        <MapPin size={10} className="text-blue-500" />
        {scoop.campus}
      </div>
    </div>
  </motion.div>
);

const RightSidebar = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedTopics = showAll ? TOPICS : TOPICS.slice(0, 5);

  return (
    <aside className="fixed right-0 top-0 bottom-0 w-[350px] hidden xl:flex flex-col py-10 px-8 gap-6 z-50 overflow-y-auto no-scrollbar">
      <div className="relative group">
        <Search
          className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
          size={18}
        />
        <input
          type="text"
          placeholder="Recherche..."
          className="glass-input w-full rounded-full py-4 pl-14 pr-6 text-sm text-white placeholder:text-white/20 outline-none"
        />
      </div>
      <div className="glass-card p-6 rounded-3xl border-white/5 space-y-6">
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
          Sujets Brûlants
        </h2>
        <div className="space-y-4">
          {displayedTopics.map((trend) => (
            <div key={trend.name} className="group cursor-pointer">
              <div className="flex justify-between items-center">
                <p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">
                  #{trend.name}
                </p>
                <span className="text-[9px] font-black text-white/20">
                  {trend.posts} posts
                </span>
              </div>
            </div>
          ))}
          {TOPICS.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full py-3 mt-4 rounded-full bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              {showAll ? "Réduire" : "Voir plus"}{" "}
              <ChevronDown
                size={14}
                className={`transition-transform ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </div>
      </div>
      <div className="glass-card p-6 rounded-3xl border-white/5 space-y-4 overflow-hidden">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="text-pink-500" size={18} />
          <h2 className="text-[10px] font-black text-white uppercase tracking-widest">
            Événements
          </h2>
        </div>
        <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            alt="Gala"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <p className="absolute bottom-4 left-4 text-xs font-black text-white uppercase">
            Gala Annuel 2026
          </p>
        </div>
      </div>
      
      <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-6 bg-white/5 shrink-0 mb-10">
        <div className="flex items-center gap-3">
          <LayoutGrid className="text-blue-400" size={20} />
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Top Canaux</h4>
        </div>
        <div className="space-y-5">
          {[{ name: "Général", icon: "🌐", active: "2.4k" }, { name: "BDE MDS", icon: "🎉", active: "1.1k" }, { name: "Jobs", icon: "💼", active: "850" }].map((canal) => (
            <div key={canal.name} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg group-hover:bg-white/10 transition-colors">{canal.icon}</div>
                <div><p className="text-xs font-black text-white">{canal.name}</p><p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">{canal.active} actifs</p></div>
              </div>
              <ChevronRight size={14} className="text-white/20 group-hover:text-white transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default function FeedPage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Récent");
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      if (scrolled !== showScroll) setShowScroll(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showScroll]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div animate={{ opacity: [0.4, 0.6, 0.4] }} transition={{ duration: 10, repeat: Infinity }} className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full" />
        <motion.div animate={{ opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 12, repeat: Infinity }} className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main className={`mx-auto min-h-screen transition-all duration-500 max-w-[650px] ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}>
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl px-8 py-8 border-b border-white/5">
          <div className="flex items-center justify-between max-w-xl mx-auto px-4 mb-6">
            <h1 className="text-2xl font-black tracking-[0.2em] uppercase">Community Hub</h1>
            <button onClick={handleRefresh} className={`p-2.5 rounded-full glass-card border-white/10 text-white/40 hover:text-white transition-all ${isRefreshing ? "animate-spin" : ""}`}><RefreshCw size={16} /></button>
          </div>
          
          <div className="flex items-center justify-center gap-2 p-1 rounded-full glass-card border-white/5 bg-white/5 max-w-fit mx-auto">
            {["Récent", "Populaire", "Mon Campus"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeFilter === filter 
                    ? "bg-white text-black shadow-xl scale-105" 
                    : "text-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <div className="px-4 py-10">
          <motion.div
            layout
            className={`glass-card mb-12 overflow-hidden transition-all duration-500 mx-auto ${isTyping ? "rounded-[2rem] p-6 max-w-xl" : "rounded-full p-3 px-5 max-w-lg hover:bg-white/5"}`}
          >
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white text-[10px] shrink-0 border border-white/10 shadow-lg">
                R
              </div>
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
                        <ImageIcon
                          size={18}
                          className="hover:text-blue-400 cursor-pointer transition-colors"
                        />
                        <Smile
                          size={18}
                          className="hover:text-blue-400 cursor-pointer transition-colors"
                        />
                        <MapPin
                          size={18}
                          className="hover:text-blue-400 cursor-pointer transition-colors"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => {
                            setIsTyping(false);
                            setContent("");
                          }}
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
            {SCOOPS.map((scoop) => (
              <ScoopCard key={scoop.id} scoop={scoop} />
            ))}
          </div>

          <div className="py-16 text-center space-y-4 opacity-30">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-black uppercase tracking-[0.5em]">
              Fin de transmission
            </p>
          </div>
        </div>
      </main>

      <RightSidebar />

      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-10 right-10 xl:right-[380px] w-14 h-14 rounded-full glass-card border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-50 shadow-2xl active:scale-90"
          >
            <ChevronUp size={28} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
