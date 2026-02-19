"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronUp,
  Image as ImageIcon,
  Info,
  MapPin,
  RefreshCw,
  Smile,
  WifiOff,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RightPanel } from "@/components/RightPanel";
import { ScoopCard } from "@/components/ScoopCard";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { Tooltip } from "@/components/ui/Tooltip";
import { useAuth } from "@/context/AuthContext";
import { INITIAL_SCOOPS } from "@/lib/mockData";

export default function FeedPage() {
  const { canPublish, user: currentUser } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Récent");
  const [content, setContent] = useState("");
  const [scoops, setScoops] = useState(INITIAL_SCOOPS);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading || isFetchingMore) return;

    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMoreScoops();
      }
    });

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [isLoading, isFetchingMore, scoops]);

  const loadMoreScoops = () => {
    setIsFetchingMore(true);
    setTimeout(() => {
      const moreScoops = INITIAL_SCOOPS.map((s) => ({
        ...s,
        id: `${s.id}-${Date.now()}-${Math.random()}`,
      }));
      setScoops((prev) => [...prev, ...moreScoops]);
      setIsFetchingMore(false);
    }, 1000);
  };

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
              type="button"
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
                type="button"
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
            className={`glass-card mb-12 overflow-hidden transition-all duration-500 mx-auto ${isTyping ? "rounded-[2rem] p-6 max-w-xl" : "rounded-full p-3 px-5 max-w-lg hover:bg-white/5"} ${!canPublish && currentUser?.type === "STUDENT" ? "opacity-60 grayscale-[0.5]" : ""}`}
          >
            <div className="flex gap-3 items-center">
              {!canPublish && currentUser?.type === "STUDENT" ? (
                <Tooltip content="WiFi MDS Requis">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-lg">
                    <WifiOff size={14} className="text-amber-500" />
                  </div>
                </Tooltip>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white text-[10px] shrink-0 border border-white/10 shadow-lg">
                  {currentUser?.avatar || "R"}
                </div>
              )}
              <div className="flex-grow">
                <textarea
                  ref={textareaRef}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onFocus={() => setIsTyping(true)}
                  disabled={!canPublish && currentUser?.type === "STUDENT"}
                  placeholder={
                    !canPublish && currentUser?.type === "STUDENT"
                      ? "Connectez-vous au WiFi MDS pour scoop..."
                      : "Un scoop ?"
                  }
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
                          type="button"
                          onClick={() => {
                            setIsTyping(false);
                            setContent("");
                          }}
                          className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white"
                        >
                          Fermer
                        </button>
                        <div className="relative group/publish">
                          <button
                            type="button"
                            disabled={!content.trim() || !canPublish}
                            className={`px-5 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest transition-all ${content.trim() && canPublish ? "bg-white text-black shadow-xl" : "bg-white/5 text-white/10 cursor-not-allowed"}`}
                          >
                            Publier
                          </button>
                          {!canPublish && currentUser?.type === "STUDENT" && (
                            <div className="absolute bottom-full right-0 mb-3 px-4 py-3 rounded-2xl bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest w-64 opacity-0 group-hover/publish:opacity-100 transition-all pointer-events-none shadow-2xl flex items-center gap-3 z-50">
                              <Info size={16} />
                              WiFi MDS Requis
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            {isLoading ? (
              <>
                <ScoopSkeleton />
                <ScoopSkeleton />
                <ScoopSkeleton />
              </>
            ) : (
              scoops.map((scoop) => <ScoopCard key={scoop.id} scoop={scoop} />)
            )}
          </div>

          <div
            ref={loadMoreRef}
            className="h-10 w-full flex items-center justify-center mt-8"
          >
            {isFetchingMore && (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
                  Chargement des scoops...
                </p>
              </div>
            )}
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
            type="button"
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
