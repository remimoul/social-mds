"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Hash,
  Image as ImageIcon,
  Send,
  Smile,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CampusBadge } from "@/components/ui/CampusBadge";
import { Tooltip } from "@/components/ui/Tooltip";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

interface CreateScoopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CAMPUSES = [
  "Paris",
  "Lyon",
  "Bordeaux",
  "Nantes",
  "Lille",
  "Aix-en-Provence",
];

export const CreateScoopModal = ({
  isOpen,
  onClose,
}: CreateScoopModalProps) => {
  const [content, setContent] = useState("");
  const [campus, setCampus] = useState("Paris");
  const [showCampusList, setShowCampusList] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { showToast } = useToast();
  const { canPublish, user: currentUser, token } = useAuth();

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Mock image upload
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages([...images, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = async () => {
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
          imageUrl: images.length > 0 ? images[0] : null,
          channelId: null, // Optional
        }),
      });

      if (response.ok) {
        showToast("Votre scoop a été publié avec succès !");
        // Reset and close
        setContent("");
        setTags([]);
        setImages([]);
        onClose();
      } else {
        const data = await response.json();
        showToast(data.error || "Erreur lors de la publication.", "error");
      }
    } catch (_err) {
      showToast("Impossible de contacter le serveur.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-end sm:items-center justify-center z-[201] pointer-events-none p-0 sm:p-4">
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="w-full max-w-2xl h-[92vh] sm:h-auto glass-card rounded-t-[2rem] sm:rounded-[3rem] border-foreground/10 shadow-[0_0_100px_rgba(37,99,235,0.15)] dark:shadow-[0_0_100px_rgba(37,99,235,0.2)] overflow-hidden pointer-events-auto bg-background/95 dark:bg-[#020617]/90"
            >
              {/* Header */}
              <div className="px-6 sm:px-8 py-4 sm:py-6 border-b border-foreground/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Sparkles size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2
                        id="modal-title"
                        className="text-base sm:text-lg font-black tracking-tight text-foreground uppercase"
                      >
                        Nouveau Scoop
                      </h2>
                    </div>
                    <p className="text-[8px] sm:text-[10px] font-bold text-muted uppercase tracking-[0.2em]">
                      Partagez avec la communauté
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer la modale"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6 sm:space-y-8 max-h-[calc(92vh-160px)] sm:max-h-none overflow-y-auto no-scrollbar">
                {/* WiFi Warning for Students */}
                {!canPublish && currentUser?.role === "SIMPLE" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-amber-500/10 border border-amber-500/20 flex gap-3 sm:gap-4 items-center"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <WifiOff size={18} className="text-amber-500" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] sm:text-xs font-black text-amber-500 uppercase tracking-widest">
                        Zone restreinte
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-medium text-amber-500/60 leading-tight">
                        En tant qu&apos;étudiant, vous devez être connecté au
                        WiFi du campus MyDigitalSchool pour publier un scoop.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Content Area */}
                <div className="flex gap-3 sm:gap-4">
                  {!canPublish && currentUser?.role === "SIMPLE" ? (
                    <Tooltip content="WiFi MDS Requis">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-lg">
                        <WifiOff size={16} className="text-amber-500" />
                      </div>
                    </Tooltip>
                  ) : (
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 border border-foreground/10 flex items-center justify-center text-xs sm:text-sm font-black text-white shrink-0 overflow-hidden relative">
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
                  <div className="flex-grow space-y-4">
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Quoi de neuf aujourd'hui ?"
                      className="w-full bg-transparent text-foreground text-lg sm:text-xl placeholder:text-muted outline-none resize-none min-h-[100px] sm:min-h-[120px] font-medium"
                    />

                    {/* Image Preview */}
                    {images.length > 0 && (
                      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {images.map((img, i) => {
                          const key = `img-preview-${i}`;
                          return (
                            <div key={key} className="relative group shrink-0">
                              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl border border-foreground/10 overflow-hidden relative">
                                <Image
                                  src={img}
                                  alt="Preview"
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setImages(
                                    images.filter((_, idx) => idx !== i),
                                  )
                                }
                                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {/* Campus Selector */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowCampusList(!showCampusList)}
                      className="w-full glass-card bg-foreground/5 border-foreground/5 p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center justify-between group hover:border-foreground/20 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <CampusBadge
                          campus={campus}
                          size="sm"
                          className="pointer-events-none"
                        />
                      </div>
                      <ChevronDown
                        size={14}
                        className={`text-muted group-hover:text-foreground transition-all ${showCampusList ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {showCampusList && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute bottom-full mb-2 left-0 right-0 glass-card border border-foreground/10 bg-background/95 dark:bg-[#0f172a] rounded-xl sm:rounded-2xl overflow-hidden z-10 shadow-2xl"
                        >
                          {CAMPUSES.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                setCampus(c);
                                setShowCampusList(false);
                              }}
                              className="w-full px-5 py-2.5 sm:px-6 sm:py-3 text-left text-[10px] sm:text-xs font-bold text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                            >
                              {c}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Tags Input */}
                  <div className="glass-card bg-foreground/5 border-foreground/5 p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-3 focus-within:border-foreground/20 transition-all">
                    <Hash size={16} className="text-purple-500" />
                    <div className="flex-grow">
                      <p className="text-[8px] sm:text-[9px] font-black text-muted uppercase tracking-widest">
                        Tags
                      </p>
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                        placeholder="Ajouter un tag..."
                        className="bg-transparent text-xs font-bold text-foreground outline-none w-full placeholder:text-muted"
                      />
                    </div>
                  </div>
                </div>

                {/* Tags List */}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] sm:text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-tighter"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          aria-label={`Supprimer le tag ${tag}`}
                          className="text-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 sm:px-8 py-4 sm:py-6 bg-foreground/5 border-t border-foreground/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 w-full sm:w-auto justify-start">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Ajouter une image"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-muted hover:text-blue-500 hover:bg-blue-500/10 transition-all"
                    title="Ajouter une image"
                  >
                    <ImageIcon size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Ajouter un emoji"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-muted hover:text-yellow-500 hover:bg-yellow-500/10 transition-all"
                  >
                    <Smile size={20} />
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                    accept="image/*"
                  />
                </div>

                <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/5 bg-foreground/5 relative group/info">
                    <Globe size={14} className="text-green-500" />
                    <span className="text-[9px] sm:text-[10px] font-black uppercase text-muted tracking-widest">
                      Public
                    </span>
                  </div>
                  <div className="relative group/publish flex-grow sm:flex-grow-0">
                    <Button
                      variant="secondary"
                      disabled={!content.trim() || !canPublish || isSubmitting}
                      onClick={handlePublish}
                      className="w-full sm:w-auto px-6 sm:px-8 py-3"
                      isLoading={isSubmitting}
                      icon={<Send size={16} />}
                    >
                      {isSubmitting ? "Publication..." : "Publier"}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
