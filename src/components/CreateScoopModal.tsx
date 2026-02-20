"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Hash,
  Image as ImageIcon,
  Info,
  MapPin,
  Send,
  Smile,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { showToast } = useToast();
  const { canPublish, user: currentUser } = useAuth();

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

  const handlePublish = () => {
    if (!canPublish) return;
    console.log("Publishing Scoop:", { content, campus, tags, images });
    showToast("Votre scoop a été publié avec succès !");
    // Reset and close
    setContent("");
    setTags([]);
    setImages([]);
    onClose();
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
          <div className="fixed inset-0 flex items-center justify-center z-[201] pointer-events-none p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="w-full max-w-2xl glass-card rounded-[3rem] border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.2)] overflow-hidden pointer-events-auto bg-[#020617]/90"
            >
              {/* Header */}
              <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2
                        id="modal-title"
                        className="text-lg font-black tracking-tight text-white uppercase"
                      >
                        Nouveau Scoop
                      </h2>
                    </div>
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                      Partagez avec la communauté
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer la modale"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white/20 hover:text-white hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-8 space-y-8">
                {/* WiFi Warning for Students */}
                {!canPublish && currentUser?.type === "STUDENT" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex gap-4 items-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <WifiOff size={20} className="text-amber-500" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-black text-amber-500 uppercase tracking-widest">
                        Zone restreinte
                      </p>
                      <p className="text-[10px] font-medium text-amber-500/60 leading-tight">
                        En tant qu&apos;étudiant, vous devez être connecté au
                        WiFi du campus MyDigitalSchool pour publier un scoop.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Content Area */}
                <div className="flex gap-4">
                  {!canPublish && currentUser?.type === "STUDENT" ? (
                    <Tooltip content="WiFi MDS Requis">
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-lg">
                        <WifiOff size={18} className="text-amber-500" />
                      </div>
                    </Tooltip>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 border border-white/10 flex items-center justify-center text-sm font-black text-white shrink-0">
                      {currentUser?.avatar || "R"}
                    </div>
                  )}
                  <div className="flex-grow space-y-4">
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Quoi de neuf aujourd'hui ?"
                      className="w-full bg-transparent text-white text-xl placeholder:text-white/10 outline-none resize-none min-h-[120px] font-medium"
                    />

                    {/* Image Preview */}
                    {images.length > 0 && (
                      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {images.map((img, i) => (
                          <div
                            key={img}
                            className="relative group shrink-0 w-32 h-32"
                          >
                            <Image
                              src={img}
                              alt="Preview"
                              fill
                              className="object-cover rounded-2xl border border-white/10"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setImages(images.filter((_, idx) => idx !== i))
                              }
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Campus Selector */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowCampusList(!showCampusList)}
                      className="w-full glass-card bg-white/5 border-white/5 p-4 rounded-2xl flex items-center justify-between group hover:border-white/20 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-blue-500" />
                        <div className="text-left">
                          <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">
                            Campus
                          </p>
                          <p className="text-xs font-bold text-white">
                            {campus}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        size={14}
                        className={`text-white/20 group-hover:text-white transition-all ${showCampusList ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {showCampusList && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute bottom-full mb-2 left-0 right-0 glass-card border-white/10 bg-[#0f172a] rounded-2xl overflow-hidden z-10 shadow-2xl"
                        >
                          {CAMPUSES.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                setCampus(c);
                                setShowCampusList(false);
                              }}
                              className="w-full px-6 py-3 text-left text-xs font-bold text-white/60 hover:text-white hover:bg-white/5 transition-all"
                            >
                              {c}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Tags Input */}
                  <div className="glass-card bg-white/5 border-white/5 p-4 rounded-2xl flex items-center gap-3 focus-within:border-white/20 transition-all">
                    <Hash size={18} className="text-purple-500" />
                    <div className="flex-grow">
                      <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">
                        Tags
                      </p>
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                        placeholder="Ajouter un tag..."
                        className="bg-transparent text-xs font-bold text-white outline-none w-full placeholder:text-white/10"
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
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-tighter"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          aria-label={`Supprimer le tag ${tag}`}
                          className="text-blue-400/40 hover:text-blue-400 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-8 py-6 bg-white/5 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Ajouter une image"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white/20 hover:text-blue-400 hover:bg-blue-400/10 transition-all"
                    title="Ajouter une image"
                  >
                    <ImageIcon size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Ajouter un emoji"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white/20 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all"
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

                <div className="flex items-center gap-6">
                  <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/5 relative group/info">
                    <Globe size={14} className="text-green-500" />
                    <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">
                      Public
                    </span>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 rounded-xl bg-white text-black text-[9px] font-bold w-48 opacity-0 group-hover/info:opacity-100 transition-all pointer-events-none shadow-2xl">
                      Visible par tous les membres de la communauté MDS.
                    </div>
                  </div>
                  <div className="relative group/publish">
                    <Button
                      variant="secondary"
                      disabled={!content.trim() || !canPublish}
                      onClick={handlePublish}
                      className="px-8"
                      icon={<Send size={16} />}
                    >
                      Publier le Scoop
                    </Button>
                    {!canPublish && currentUser?.type === "STUDENT" && (
                      <div className="absolute bottom-full right-0 mb-3 px-4 py-3 rounded-2xl bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest w-64 opacity-0 group-hover/publish:opacity-100 transition-all pointer-events-none shadow-2xl flex items-center gap-3">
                        <Info size={16} />
                        WiFi MDS Requis
                      </div>
                    )}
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
