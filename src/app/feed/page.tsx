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
import { MainLayout } from "@/components/layouts/MainLayout";
import { ScoopCard } from "@/components/ScoopCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { Tooltip } from "@/components/ui/Tooltip";
import { useAuth } from "@/context/AuthContext";
import { INITIAL_SCOOPS } from "@/lib/mockData";

export default function FeedPage() {
  const { canPublish, user: currentUser } = useAuth();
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
      if (entries[0].isIntersecting) loadMoreScoops();
    });
    if (loadMoreRef.current) observerRef.current.observe(loadMoreRef.current);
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
    <MainLayout>
      <PageHeader
        title="Community Hub"
        titleClassName="text-2xl sm:text-3xl bg-gradient-to-r from-foreground to-muted bg-clip-text text-transparent tracking-[0.2em]"
        showBackButton={false}
        action={
          <button
            type="button"
            onClick={() => {
              setIsRefreshing(true);
              setTimeout(() => setIsRefreshing(false), 800);
            }}
            className={`p-2.5 rounded-full glass-feed border-foreground/10 text-muted hover:text-foreground hover:bg-foreground/5 transition-all ${isRefreshing ? "animate-spin" : ""}`}
            aria-label="Actualiser le fil"
          >
            <RefreshCw size={16} />
          </button>
        }
      >
        <div className="flex items-center justify-center gap-2 p-1.5 rounded-full glass-feed border-foreground/10 bg-foreground/5 max-w-fit mx-auto shadow-sm dark:shadow-none">
          {["Récent", "Populaire", "Mon Campus"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-foreground text-background shadow-lg dark:shadow-xl scale-[1.02] ring-2 ring-foreground/10"
                  : "text-muted hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="feed-content px-4 py-10">
        <motion.div
          layout
          className={`glass-feed mb-12 overflow-hidden transition-all duration-500 mx-auto border-foreground/10 ${isTyping ? "rounded-[2rem] p-6 max-w-xl shadow-lg dark:shadow-xl" : "rounded-full p-3 px-5 max-w-lg hover:bg-foreground/5 dark:hover:bg-foreground/5 hover:border-foreground/10"} ${!canPublish && currentUser?.type === "STUDENT" ? "opacity-60 grayscale-[0.5]" : ""}`}
        >
          <div className="flex gap-3 items-center">
            {!canPublish && currentUser?.type === "STUDENT" ? (
              <Tooltip content="WiFi MDS Requis">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-lg">
                  <WifiOff size={14} className="text-amber-500" />
                </div>
              </Tooltip>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center font-black text-white text-[10px] shrink-0 border border-foreground/10 shadow-md">
                {currentUser?.avatar || "R"}
              </div>
            )}
            <div className="flex-grow min-w-0">
              <label htmlFor="scoop-composer-input" className="sr-only italic">
                {!canPublish && currentUser?.type === "STUDENT"
                  ? "Zone de rédaction (WiFi MDS requis)"
                  : "Écrire un scoop"}
              </label>
              <textarea
                id="scoop-composer-input"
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
                rows={1}
                maxLength={500}
                aria-invalid={false}
                aria-describedby={isTyping ? "scoop-composer-actions" : undefined}
                className={`w-full bg-transparent text-foreground placeholder:text-muted/90 placeholder:italic outline-none resize-none transition-all duration-300 focus:ring-0 ${
                  isTyping
                    ? "text-base min-h-[100px] mt-2 leading-relaxed"
                    : "text-sm min-h-[28px] py-0 leading-[28px] cursor-pointer"
                }`}
              />

              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    id="scoop-composer-actions"
                    className="flex items-center justify-between pt-4 border-t border-foreground/5 mt-3"
                  >
                    <div className="flex gap-4 text-muted">
                      <ImageIcon
                        size={18}
                        className="hover:text-blue-500 cursor-pointer transition-colors"
                      />
                      <Smile
                        size={18}
                        className="hover:text-blue-500 cursor-pointer transition-colors"
                      />
                      <MapPin
                        size={18}
                        className="hover:text-blue-500 cursor-pointer transition-colors"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setIsTyping(false);
                          setContent("");
                        }}
                        className="text-[9px] font-black uppercase tracking-widest text-muted hover:text-foreground"
                      >
                        Fermer
                      </button>
                      <div className="relative group/publish">
                        <button
                          type="button"
                          disabled={!content.trim() || !canPublish}
                          className={`px-5 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest transition-all ${content.trim() && canPublish ? "bg-foreground text-background shadow-lg hover:opacity-90 dark:shadow-xl" : "bg-foreground/5 text-muted cursor-not-allowed"}`}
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
              <p className="text-[10px] font-black uppercase tracking-widest text-muted">
                Chargement des scoops...
              </p>
            </div>
          )}
        </div>

        <div className="py-16 text-center space-y-4">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent dark:via-foreground/20 mx-auto mb-4" />
          <p className="text-xs font-black uppercase tracking-[0.6em] text-muted/90">
            Fin de transmission
          </p>
        </div>
      </div>

      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-10 right-10 xl:right-[440px] w-14 h-14 rounded-full glass-feed border-foreground/20 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all z-[200] shadow-xl dark:shadow-2xl dark:shadow-black/30 active:scale-90"
          >
            <ChevronUp size={28} strokeWidth={3} />
          </motion.button>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
