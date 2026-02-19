"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Calendar,
  ChevronRight,
  ChevronUp,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
  MapPin,
  MessageSquare,
  RefreshCw,
  Repeat2,
  Search,
  Send,
  Share2,
  Smile,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { TrendingSidebar } from "@/components/stats/TrendingSidebar";

// --- Types & Data ---
type Comment = {
  id: string;
  author: string;
  role: string;
  content: string;
  time: string;
};
type Scoop = {
  id: string;
  user: any;
  content: string;
  time: string;
  stats: any;
  campus: string;
  image?: string;
  hasLiked?: boolean;
};

const INITIAL_SCOOPS: Scoop[] = [
  {
    id: "1",
    user: {
      name: "Maxime",
      handle: "max_digital",
      avatar: "M",
      role: "B3 Digital",
    },
    content:
      "La machine à café du 3ème est ENFIN réparée ! On va pouvoir survivre à ce lundi. Qui est chaud pour un café ? ☕️⚡️ #MDSLife",
    time: "2m",
    stats: { comments: 1, likes: 48 },
    campus: "Paris",
  },
  {
    id: "2",
    user: {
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
    stats: { comments: 0, likes: 89 },
    campus: "Lyon",
  },
];

const ScoopCard = ({ scoop: initialScoop }: { scoop: Scoop }) => {
  const [scoop, setScoop] = useState(initialScoop);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setContentText] = useState("");
  const [comments, setComments] = useState<Comment[]>(
    initialScoop.id === "1"
      ? [
          {
            id: "c1",
            author: "Lucie",
            role: "B2",
            content: "C'est clair ! On va enfin pouvoir bosser ☕️",
            time: "1m",
          },
        ]
      : [],
  );

  const toggleLike = () => {
    setScoop((prev) => ({
      ...prev,
      hasLiked: !prev.hasLiked,
      stats: {
        ...prev.stats,
        likes: prev.hasLiked ? prev.stats.likes - 1 : prev.stats.likes + 1,
      },
    }));
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: "Rémi Moul",
      role: "Me",
      content: commentText,
      time: "Maintenant",
    };
    setComments([newComment, ...comments]);
    setContentText("");
    setScoop((prev) => ({
      ...prev,
      stats: { ...prev.stats, comments: prev.stats.comments + 1 },
    }));
  };

  const renderContent = (text: string) => {
    return text.split(" ").map((word, i) =>
      word.startsWith("#") ? (
        <span key={i} className="text-blue-400 font-bold">
          {" "}
          {word}{" "}
        </span>
      ) : (
        `${word} `
      ),
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-8 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group mb-8"
    >
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 border border-white/10 flex items-center justify-center text-sm font-black uppercase text-white shadow-inner">
            {scoop.user.avatar}
          </div>
          <div>
            <h3 className="font-black text-white text-sm tracking-tight mb-0.5">
              {scoop.user.name}
            </h3>
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
              {scoop.user.role}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-white/10 text-[9px] font-black text-white/60 uppercase bg-white/5 shadow-none">
          <MapPin size={10} className="text-blue-500" />
          {scoop.campus}
        </div>
      </div>
      <p className="text-white/90 text-lg leading-relaxed mb-10 font-medium italic relative z-10 px-2">
        &ldquo;{renderContent(scoop.content)}&rdquo;
      </p>
      {scoop.image && (
        <div className="relative w-full h-80 rounded-[2.5rem] overflow-hidden mb-10 border border-white/10 shadow-2xl">
          <img
            src={scoop.image}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}
      <div className="flex items-center justify-between pt-6 border-t border-white/5 relative z-10">
        <div className="flex gap-6 md:gap-8">
          <button
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center gap-2.5 transition-all hover:scale-110 ${showComments ? "text-blue-400" : "text-white/40 hover:text-blue-400"}`}
          >
            <MessageSquare size={20} />
            <span className="text-sm font-black">{scoop.stats.comments}</span>
          </button>

          <button className="flex items-center gap-2.5 text-white/40 hover:text-green-400 transition-all hover:scale-110">
            <Repeat2 size={20} />
            <span className="text-sm font-black">5</span>
          </button>

          <button
            onClick={toggleLike}
            className={`flex items-center gap-2.5 transition-all hover:scale-110 ${scoop.hasLiked ? "text-pink-500" : "text-white/40 hover:text-pink-500"}`}
          >
            <motion.div animate={scoop.hasLiked ? { scale: [1, 1.4, 1] } : {}}>
              <Heart
                size={20}
                fill={scoop.hasLiked ? "currentColor" : "none"}
              />
            </motion.div>
            <span className="text-sm font-black">{scoop.stats.likes}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2.5 text-white/20">
            <BarChart3 size={20} />
            <span className="text-sm font-black">1.2k</span>
          </div>
        </div>

        <button className="text-white/20 hover:text-white transition-colors">
          <Share2 size={18} />
        </button>
      </div>
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 pt-6 border-t border-white/5 space-y-6"
          >
            <div className="flex gap-4 items-center">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-black border border-white/10 shrink-0">
                R
              </div>
              <div className="relative flex-grow">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setContentText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                  placeholder="Répondre au scoop..."
                  className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-xs outline-none focus:border-blue-500/50 pr-12 text-white"
                />
                <button
                  onClick={handleAddComment}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all ${commentText.trim() ? "bg-blue-500 text-white" : "text-white/20"}`}
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
            <div className="space-y-4 pl-2">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300"
                >
                  <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[9px] font-black text-white/40 shrink-0 uppercase">
                    {c.author[0]}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-white/60">
                      {c.author} • {c.role}{" "}
                      <span className="text-white/20 ml-2 font-bold uppercase tracking-tighter">
                        il y a {c.time}
                      </span>
                    </p>
                    <p className="text-xs text-white/80 leading-relaxed">
                      {c.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const RightPanel = () => {
  return (
    <aside className="hidden xl:block fixed right-12 top-10 bottom-10 w-80 z-[150]">
      <div className="flex flex-col gap-6 h-full overflow-y-auto no-scrollbar pb-10">
        <div className="relative group shrink-0 pt-2">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Recherche..."
            className="glass-input w-full rounded-full py-4 pl-14 pr-6 text-sm font-medium text-white outline-none shadow-xl"
          />
        </div>

        <TrendingSidebar />

        <div className="glass-card p-6 rounded-[2.5rem] border-white/10 bg-white/5 space-y-4 overflow-hidden shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="text-pink-500" size={18} />
            <h2 className="text-[10px] font-black text-white uppercase tracking-widest">
              Événements
            </h2>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-white/10 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Gala"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
            <p className="absolute bottom-4 left-4 text-xs font-black text-white uppercase tracking-tighter">
              Gala Annuel 2026
            </p>
          </div>
        </div>

        <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-6 bg-white/5 shrink-0 mb-10">
          <div className="flex items-center gap-3">
            <LayoutGrid className="text-blue-400" size={20} />
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
              Top Canaux
            </h4>
          </div>
          <div className="space-y-5">
            {[
              { name: "Général", icon: "🌐", active: "2.4k" },
              { name: "BDE MDS", icon: "🎉", active: "1.1k" },
              { name: "Jobs", icon: "💼", active: "850" },
            ].map((canal) => (
              <div
                key={canal.name}
                className="flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg group-hover:bg-white/10 transition-colors">
                    {canal.icon}
                  </div>
                  <div>
                    <p className="text-xs font-black text-white">
                      {canal.name}
                    </p>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                      {canal.active} actifs
                    </p>
                  </div>
                </div>
                <ChevronRight
                  size={14}
                  className="text-white/20 group-hover:text-white transition-colors"
                />
              </div>
            ))}
          </div>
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

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-0 w-[70vw] h-[70vw] bg-blue-600/10 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-purple-600/10 blur-[140px] rounded-full"
        />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`mx-auto min-h-screen transition-all duration-500 max-w-[650px] ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl px-8 py-8 border-b border-white/5">
          <div className="flex items-center justify-between max-w-xl mx-auto px-4 mb-6">
            <h1 className="text-2xl font-black tracking-[0.2em] uppercase">
              Community Hub
            </h1>
            <button
              onClick={() => {
                setIsRefreshing(true);
                setTimeout(() => setIsRefreshing(false), 800);
              }}
              className={`p-2.5 rounded-full glass-card border-white/10 text-white/40 hover:text-white transition-all ${isRefreshing ? "animate-spin" : ""}`}
            >
              <RefreshCw size={16} />
            </button>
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

          <div className="space-y-6">
            {INITIAL_SCOOPS.map((scoop) => (
              <ScoopCard key={scoop.id} scoop={scoop} />
            ))}
          </div>

          <div className="py-16 text-center space-y-4 opacity-30">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4" />
            <p className="text-xs font-black uppercase tracking-[0.6em] text-white">
              Fin de transmission
            </p>
          </div>
        </div>
      </main>

      <RightPanel />

      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-10 right-10 xl:right-[440px] w-14 h-14 rounded-full glass-card border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#020617] transition-all z-[200] shadow-2xl active:scale-90"
            style={{ backdropFilter: "blur(32px)" }}
          >
            <ChevronUp size={28} strokeWidth={3} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
