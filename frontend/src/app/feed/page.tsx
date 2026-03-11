"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronUp,
  Image as ImageIcon,
  MapPin,
  RefreshCw,
  Smile,
  WifiOff,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ScoopCard } from "@/components/ScoopCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { Tooltip } from "@/components/ui/Tooltip";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import type { Scoop } from "@/types";

export default function FeedPage() {
  const { canPublish, user: currentUser, token } = useAuth();
  const { showToast } = useToast();

  const [showScroll, setShowScroll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Récent");
  const [content, setContent] = useState("");
  const [scoops, setScoops] = useState<Scoop[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const fetchScoops = useCallback(
    async (quiet = false) => {
      if (!quiet) setIsLoading(true);
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_JAVA_BACK_API_URL || "http://localhost:8080";
        const response = await fetch(`${apiUrl}/api/posts/feed`, {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        });

        if (response.ok) {
          const data = await response.json();
          setScoops(data);
        } else {
          showToast("Erreur lors de la récupération des scoops.", "error");
        }
      } catch (_err) {
        showToast("Impossible de joindre le serveur.", "error");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [token, showToast],
  );

  useEffect(() => {
    fetchScoops();
  }, [fetchScoops]);

  const handlePublishInline = async () => {
    if (!canPublish || !content.trim()) return;

    setIsSubmitting(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_JAVA_BACK_API_URL || "http://localhost:8080";
      const response = await fetch(`${apiUrl}/api/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content,
          imageUrl: null,
          channelId: null,
        }),
      });

      if (response.ok) {
        showToast("Votre scoop a été publié avec succès !");
        setContent("");
        setIsTyping(false);
        // Refresh the feed to see the new post (it might be PENDING though)
        fetchScoops(true);
      } else {
        const data = await response.json();
        showToast(data.error || "Erreur lors de la publication.", "error");
      }
    } catch (_err) {
      showToast("Erreur de connexion.", "error");
    } finally {
      setIsSubmitting(false);
    }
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
              fetchScoops(true);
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
          className={`glass-feed mb-12 overflow-hidden transition-all duration-500 mx-auto border-foreground/10 ${isTyping ? "rounded-[2rem] p-6 max-w-xl shadow-lg dark:shadow-xl" : "rounded-full p-3 px-5 max-w-lg hover:bg-foreground/5 dark:hover:bg-foreground/5 hover:border-foreground/10"} ${!canPublish && currentUser?.role === "SIMPLE" ? "opacity-60 grayscale-[0.5]" : ""}`}
        >
          <div className="flex gap-3 items-center">
            {!canPublish && currentUser?.role === "SIMPLE" ? (
              <Tooltip content="WiFi MDS Requis">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-lg">
                  <WifiOff size={14} className="text-amber-500" />
                </div>
              </Tooltip>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center font-black text-white text-[10px] shrink-0 border border-foreground/10 shadow-md overflow-hidden relative">
                {currentUser?.avatarUrl ? (
                  <Image
                    src={currentUser.avatarUrl}
                    alt=""
                    fill
                    className="object-cover"
                  />
                ) : (
                  currentUser?.displayName?.charAt(0) || "U"
                )}
              </div>
            )}
            <div className="flex-grow min-w-0">
              <label htmlFor="scoop-composer-input" className="sr-only italic">
                {!canPublish && currentUser?.role === "SIMPLE"
                  ? "Zone de rédaction (WiFi MDS requis)"
                  : "Écrire un scoop"}
              </label>
              <textarea
                id="scoop-composer-input"
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onFocus={() => setIsTyping(true)}
                disabled={!canPublish && currentUser?.role === "SIMPLE"}
                placeholder={
                  !canPublish && currentUser?.role === "SIMPLE"
                    ? "Connectez-vous au WiFi MDS pour scoop..."
                    : "Un scoop ?"
                }
                rows={1}
                maxLength={500}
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
                      <button
                        type="button"
                        disabled={
                          !content.trim() || !canPublish || isSubmitting
                        }
                        onClick={handlePublishInline}
                        className={`px-5 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest transition-all ${content.trim() && canPublish && !isSubmitting ? "bg-foreground text-background shadow-lg hover:opacity-90 dark:shadow-xl" : "bg-foreground/5 text-muted cursor-not-allowed"}`}
                      >
                        {isSubmitting ? "Envoi..." : "Publier"}
                      </button>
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
          ) : scoops.length > 0 ? (
            scoops.map((scoop) => <ScoopCard key={scoop.id} scoop={scoop} />)
          ) : (
            <div className="text-center py-20 space-y-4">
              <p className="text-muted text-sm font-medium">
                Aucun scoop pour le moment.
              </p>
              <button
                type="button"
                onClick={() => fetchScoops()}
                className="text-blue-500 text-xs font-bold uppercase tracking-widest"
              >
                Actualiser
              </button>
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
