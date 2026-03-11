"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Camera,
  Check,
  LogOut,
  Mail,
  MapPin,
  Save,
  Shield,
  User,
  Wifi,
  WifiOff,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { PageHeader } from "@/components/ui/PageHeader";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const CAMPUSES = ["Paris", "Lyon", "Bordeaux", "Nantes", "Lille", "Nice"];

export default function SettingsPage() {
  const { user, setUser, token, isMdsWifi, logout } = useAuth();
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState("Profil");
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [formData, setFormData] = useState({
    displayName: "",
    bio: "",
    campus: "",
    avatarUrl: "",
    handle: "",
    notifications: {
      scoops: true,
      messages: true,
      mentions: true,
    },
    privacy: {
      privateProfile: false,
      onlineStatus: true,
    },
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        displayName: user.displayName || "",
        bio: user.bio || "",
        campus: user.campus || "Paris",
        avatarUrl: user.avatarUrl || "",
        handle: user.handle || "",
      }));
    }
  }, [user]);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    showToast("Déconnexion réussie.", "info");
    logout();
    setShowLogoutConfirm(false);
  };

  const handleSave = async () => {
    if (!user || !token) return;
    setIsSaving(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_JAVA_BACK_API_URL || "http://localhost:8080";
      const response = await fetch(`${apiUrl}/api/users/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          displayName: formData.displayName,
          bio: formData.bio,
          avatarUrl: formData.avatarUrl,
          handle: formData.handle,
          campus: formData.campus,
        }),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUser(updatedUser);
        localStorage.setItem("auth_user", JSON.stringify(updatedUser));
        showToast("Réglages enregistrés avec succès !", "success");
      } else {
        const data = await response.json();
        showToast(data.error || "Erreur lors de l'enregistrement.", "error");
      }
    } catch (_err) {
      showToast("Impossible de contacter le serveur.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const sections = [
    { id: "Profil", icon: <User size={18} />, label: "Profil public" },
    { id: "Compte", icon: <Mail size={18} />, label: "Compte & Sécurité" },
    { id: "Notifs", icon: <Bell size={18} />, label: "Notifications" },
    {
      id: "Confidentialité",
      icon: <Shield size={18} />,
      label: "Confidentialité",
    },
  ];

  return (
    <MainLayout maxWidth="max-w-5xl">
      <ConfirmModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={confirmLogout}
        title="Se déconnecter ?"
        description="Tu devras te reconnecter pour accéder à ton compte."
        confirmText="Déconnexion"
        variant="danger"
      />
      <PageHeader title="Réglages" subtitle="gestion du compte" />

      <div className="px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all border ${
                activeSection === section.id
                  ? "glass-card border-foreground/10 bg-foreground/5 text-foreground shadow-lg dark:shadow-xl"
                  : "border-transparent text-muted hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              <div
                className={`${activeSection === section.id ? "text-blue-500 dark:text-blue-400" : "text-current"}`}
              >
                {section.icon}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">
                {section.label}
              </span>
            </button>
          ))}
        </aside>

        <div className="lg:col-span-3 space-y-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10 rounded-[3rem] border border-foreground/10 shadow-lg dark:shadow-2xl space-y-12"
          >
            <AnimatePresence mode="wait">
              {activeSection === "Profil" && (
                <motion.div
                  key="profil"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-10"
                >
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative group cursor-pointer">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-4xl font-black text-white border border-foreground/10 shadow-inner overflow-hidden relative">
                        {formData.avatarUrl ? (
                          <Image
                            src={formData.avatarUrl}
                            alt="Avatar"
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <Camera size={40} className="text-muted" />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] flex items-center justify-center">
                        <Camera size={32} className="text-white" />
                      </div>
                    </div>
                    <div className="space-y-2 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3">
                        <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
                          {formData.displayName || "Utilisateur"}
                        </h3>
                        <RoleBadge role={user?.role || "SIMPLE"} />
                      </div>
                      <p className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">
                        {formData.handle
                          ? formData.handle.startsWith("@")
                            ? formData.handle
                            : `@${formData.handle}`
                          : "@handle"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-displayName"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Nom complet
                      </label>
                      <input
                        id="settings-displayName"
                        type="text"
                        value={formData.displayName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            displayName: e.target.value,
                          })
                        }
                        className="w-full glass-input rounded-full px-8 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20"
                        placeholder="Ton nom"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-handle"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Nom d'utilisateur (Handle)
                      </label>
                      <input
                        id="settings-handle"
                        type="text"
                        value={formData.handle}
                        onChange={(e) =>
                          setFormData({ ...formData, handle: e.target.value })
                        }
                        className="w-full glass-input rounded-full px-8 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20"
                        placeholder="@identifiant"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-campus"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Campus
                      </label>
                      <div className="relative">
                        <select
                          id="settings-campus"
                          value={formData.campus}
                          onChange={(e) =>
                            setFormData({ ...formData, campus: e.target.value })
                          }
                          className="w-full glass-input rounded-full px-8 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20 appearance-none"
                        >
                          {CAMPUSES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <MapPin
                          size={16}
                          className="absolute right-6 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-avatarUrl"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Avatar URL
                      </label>
                      <input
                        id="settings-avatarUrl"
                        type="text"
                        value={formData.avatarUrl}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            avatarUrl: e.target.value,
                          })
                        }
                        className="w-full glass-input rounded-full px-8 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="settings-bio"
                      className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                    >
                      Biographie
                    </label>
                    <textarea
                      id="settings-bio"
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      className="w-full glass-input rounded-[3rem] p-8 min-h-[120px] text-sm font-medium text-foreground resize-none border border-foreground/10 focus:border-foreground/20 placeholder:text-muted"
                      placeholder="Parle-nous de toi..."
                    />
                  </div>
                </motion.div>
              )}

              {activeSection === "Compte" && (
                <motion.div
                  key="compte"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-email"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Email académique
                      </label>
                      <div
                        id="settings-email"
                        className="glass-card bg-foreground/5 border border-foreground/10 p-4 px-8 rounded-full flex items-center gap-3 opacity-80"
                      >
                        <Mail size={18} className="text-muted" />
                        <span className="text-sm font-bold text-foreground">
                          {user?.email}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="settings-auth-method"
                        className="text-[10px] font-black uppercase tracking-widest text-muted ml-4"
                      >
                        Authentification
                      </label>
                      <div
                        id="settings-auth-method"
                        className="glass-card bg-foreground/5 border border-foreground/10 p-4 px-8 rounded-full flex items-center justify-between gap-3"
                      >
                        <span className="text-xs font-bold text-foreground italic">
                          Sécurisé par MagicLink
                        </span>
                        <Check className="text-blue-500" size={16} />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 px-8 rounded-full border flex items-center gap-4 ${isMdsWifi ? "bg-green-500/5 border-green-500/10 text-green-500" : "bg-red-500/5 border-red-500/10 text-red-500"}`}
                  >
                    {isMdsWifi ? <Wifi size={20} /> : <WifiOff size={20} />}
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest">
                        Statut Réseau
                      </p>
                      <p className="text-[10px] font-bold opacity-60">
                        {isMdsWifi
                          ? "Connecté au WiFi MyDigitalSchool"
                          : "Hors réseau MDS (Restriction activée)"}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === "Notifs" && (
                <motion.div
                  key="notifs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {[
                    {
                      id: "scoops",
                      label: "Nouveaux Scoops",
                      desc: "Recevoir une notification quand un nouveau scoop est publié sur ton campus.",
                    },
                    {
                      id: "messages",
                      label: "Messages privés",
                      desc: "Recevoir une notification quand tu reçois un message direct.",
                    },
                    {
                      id: "mentions",
                      label: "Mentions & Tags",
                      desc: "Recevoir une notification quand quelqu'un te mentionne dans un scoop.",
                    },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-6 px-10 rounded-full bg-foreground/5 border border-foreground/10"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-black uppercase tracking-tight text-foreground">
                          {item.label}
                        </p>
                        <p className="text-[10px] font-medium text-muted">
                          {item.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            notifications: {
                              ...formData.notifications,
                              [item.id]:
                                !formData.notifications[
                                  item.id as keyof typeof formData.notifications
                                ],
                            },
                          })
                        }
                        className={`w-12 h-6 rounded-full transition-all relative ${formData.notifications[item.id as keyof typeof formData.notifications] ? "bg-blue-600" : "bg-foreground/10"}`}
                      >
                        <motion.div
                          animate={{
                            x: formData.notifications[
                              item.id as keyof typeof formData.notifications
                            ]
                              ? 24
                              : 4,
                          }}
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                        />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeSection === "Confidentialité" && (
                <motion.div
                  key="privacy"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between p-6 px-10 rounded-full bg-foreground/5 border border-foreground/10">
                    <div className="space-y-1">
                      <p className="text-sm font-black uppercase tracking-tight text-foreground">
                        Profil Privé
                      </p>
                      <p className="text-[10px] font-medium text-muted">
                        Seulement tes abonnés pourront voir tes scoops.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          privacy: {
                            ...formData.privacy,
                            privateProfile: !formData.privacy.privateProfile,
                          },
                        })
                      }
                      className={`w-12 h-6 rounded-full transition-all relative ${formData.privacy.privateProfile ? "bg-blue-600" : "bg-foreground/10"}`}
                    >
                      <motion.div
                        animate={{
                          x: formData.privacy.privateProfile ? 24 : 4,
                        }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-6 px-10 rounded-full bg-foreground/5 border border-foreground/10">
                    <div className="space-y-1">
                      <p className="text-sm font-black uppercase tracking-tight text-foreground">
                        Statut en ligne
                      </p>
                      <p className="text-[10px] font-medium text-muted">
                        Affiche quand tu es actif sur le réseau.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          privacy: {
                            ...formData.privacy,
                            onlineStatus: !formData.privacy.onlineStatus,
                          },
                        })
                      }
                      className={`w-12 h-6 rounded-full transition-all relative ${formData.privacy.onlineStatus ? "bg-blue-600" : "bg-foreground/10"}`}
                    >
                      <motion.div
                        animate={{ x: formData.privacy.onlineStatus ? 24 : 4 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-8 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <button
                type="button"
                onClick={handleLogout}
                className="group flex items-center gap-3 px-6 py-2.5 rounded-full border border-red-500/20 bg-red-500/5 text-[10px] font-black uppercase tracking-[0.2em] text-red-500/70 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-all duration-300 button-glass shadow-none hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]"
              >
                <LogOut
                  size={14}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                Se déconnecter
              </button>
              <Button
                type="button"
                onClick={handleSave}
                isLoading={isSaving}
                className="w-full sm:w-auto px-12"
                icon={<Save size={16} />}
              >
                Enregistrer
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
