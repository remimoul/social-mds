"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, MapPin, Save, User, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import type { User as UserType } from "@/types";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CAMPUSES = ["Paris", "Lyon", "Bordeaux", "Nantes", "Lille", "Nice"];

export const EditProfileModal = ({
  isOpen,
  onClose,
}: EditProfileModalProps) => {
  const { user, setUser } = useAuth();
  const { showToast } = useToast();
  const [formData, setFormData] = useState<Partial<UserType>>({
    name: "",
    bio: "",
    campus: "",
    avatar: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        bio: user.bio || "",
        campus: user.campus,
        avatar: user.avatar,
      });
    }
  }, [user]);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setUser({
      ...user,
      ...formData,
    } as UserType);

    showToast("Profil mis à jour avec succès !", "success");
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
              className="w-full max-w-2xl glass-card rounded-[3rem] border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.1)] overflow-hidden pointer-events-auto bg-[#020617]/90"
            >
              {/* Header */}
              <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <User size={20} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-tight text-white uppercase">
                      Modifier le profil
                    </h2>
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                      Personnalisez votre présence sur MDS
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white/20 hover:text-white hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="p-8 space-y-8">
                  {/* Avatar Edit */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative group cursor-pointer">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-zinc-800 flex items-center justify-center text-4xl font-bold text-white/20 border-2 border-dashed border-white/10 group-hover:border-indigo-500 transition-all overflow-hidden">
                        {formData.avatar ? (
                          formData.avatar.length === 1 ? (
                            <span>{formData.avatar}</span>
                          ) : (
                            <Image
                              src={formData.avatar}
                              alt="Avatar"
                              fill
                              className="object-cover"
                            />
                          )
                        ) : (
                          <Camera size={40} />
                        )}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]">
                        <Camera size={32} className="text-white" />
                      </div>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
                      Cliquez pour changer d&apos;avatar
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="modalFullName"
                        className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4"
                      >
                        Nom complet
                      </label>
                      <input
                        id="modalFullName"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full glass-card bg-white/5 border-white/5 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-white/20 transition-all"
                        placeholder="Votre nom"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="modalCampus"
                        className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4"
                      >
                        Campus
                      </label>
                      <div className="relative">
                        <select
                          id="modalCampus"
                          value={formData.campus}
                          onChange={(e) =>
                            setFormData({ ...formData, campus: e.target.value })
                          }
                          className="w-full glass-card bg-white/5 border-white/5 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-white/20 transition-all appearance-none"
                        >
                          {CAMPUSES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <MapPin
                          size={16}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="modalBio"
                      className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-4"
                    >
                      Ma Bio
                    </label>
                    <textarea
                      id="modalBio"
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      className="w-full glass-card bg-white/5 border-white/5 rounded-[2rem] px-6 py-4 text-sm text-white outline-none focus:border-white/20 transition-all min-h-[120px] resize-none"
                      placeholder="Dites-en un peu plus sur vous..."
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-white/5 border-t border-white/5 flex items-center justify-end gap-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-all"
                  >
                    Annuler
                  </button>
                  <Button
                    variant="secondary"
                    type="submit"
                    className="px-10"
                    icon={<Save size={16} />}
                  >
                    Enregistrer
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
