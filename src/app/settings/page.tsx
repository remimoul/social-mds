"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Mail,
  MapPin,
  Palette,
  Save,
  Shield,
  User,
  Wifi,
  WifiOff,
  Camera,
  Check,
  Moon,
  Sun,
  Monitor,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";

const CAMPUSES = [
  "Paris",
  "Lyon",
  "Bordeaux",
  "Nantes",
  "Lille",
  "Nice",
];

export default function SettingsPage() {
  const { user, setUser, isMdsWifi, logout } = useAuth();
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState("Profil");
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    showToast("Déconnexion réussie.", "info");
    logout();
    setShowLogoutConfirm(false);
  };

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    campus: "",
    avatar: "",
    notifications: {
      scoops: true,
      messages: true,
      mentions: true,
    },
    theme: "system",
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name,
        bio: user.bio || "",
        campus: user.campus,
        avatar: user.avatar,
      }));
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setUser({
      ...user,
      name: formData.name,
      bio: formData.bio,
      campus: formData.campus,
      avatar: formData.avatar,
    });

    setIsSaving(false);
    showToast("Réglages enregistrés avec succès !", "success");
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
    { id: "Apparence", icon: <Palette size={18} />, label: "Apparence" },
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
                      <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-4xl font-black text-white border border-foreground/10 shadow-inner overflow-hidden">
                        {formData.avatar ? (
                          formData.avatar.length === 1 ? (
                            formData.avatar
                          ) : (
                            <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                          )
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
                          {formData.name || "Utilisateur"}
                        </h3>
                        <RoleBadge role={user?.type || "STUDENT"} />
                      </div>
                      <p className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">
                        @{user?.handle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-4">
                        Nom complet
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full glass-input rounded-2xl px-6 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20"
                        placeholder="Ton nom"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-4">
                        Campus
                      </label>
                      <div className="relative">
                        <select
                          value={formData.campus}
                          onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                          className="w-full glass-input rounded-2xl px-6 py-4 text-sm font-medium text-foreground border border-foreground/10 focus:border-foreground/20 appearance-none"
                        >
                          {CAMPUSES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <MapPin size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-4">
                      Biographie
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full glass-input rounded-[2rem] p-6 min-h-[120px] text-sm font-medium text-foreground resize-none border border-foreground/10 focus:border-foreground/20 placeholder:text-muted"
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
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-4">
                        Email académique
                      </label>
                      <div className="glass-card bg-foreground/5 border border-foreground/10 p-4 rounded-2xl flex items-center gap-3 opacity-80">
                        <Mail size={18} className="text-muted" />
                        <span className="text-sm font-bold text-foreground">{user?.email}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted ml-4">
                        Mot de passe
                      </label>
                      <div className="glass-card bg-foreground/5 border border-foreground/10 p-4 rounded-2xl flex items-center justify-between gap-3">
                        <span className="text-sm font-bold text-foreground">••••••••••••</span>
                        <button type="button" className="text-[9px] font-black uppercase tracking-widest text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300">Modifier</button>
                      </div>
                    </div>
                  </div>
                  
                  <div
                    className={`p-6 rounded-3xl border flex items-center gap-3 ${isMdsWifi ? "bg-green-500/5 border-green-500/10 text-green-500" : "bg-red-500/5 border-red-500/10 text-red-500"}`}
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
                    { id: "scoops", label: "Nouveaux Scoops", desc: "Recevoir une notification quand un nouveau scoop est publié sur ton campus." },
                    { id: "messages", label: "Messages privés", desc: "Recevoir une notification quand tu reçois un message direct." },
                    { id: "mentions", label: "Mentions & Tags", desc: "Recevoir une notification quand quelqu'un te mentionne dans un scoop." },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-6 rounded-3xl bg-foreground/5 border border-foreground/10">
                      <div className="space-y-1">
                        <p className="text-sm font-black uppercase tracking-tight text-foreground">{item.label}</p>
                        <p className="text-[10px] font-medium text-muted">{item.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          notifications: {
                            ...formData.notifications,
                            [item.id]: !formData.notifications[item.id as keyof typeof formData.notifications]
                          }
                        })}
                        className={`w-12 h-6 rounded-full transition-all relative ${formData.notifications[item.id as keyof typeof formData.notifications] ? "bg-blue-600" : "bg-foreground/10"}`}
                      >
                        <motion.div
                          animate={{ x: formData.notifications[item.id as keyof typeof formData.notifications] ? 24 : 4 }}
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                        />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeSection === "Apparence" && (
                <motion.div
                  key="apparence"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: "light", icon: <Sun size={20} />, label: "Clair" },
                      { id: "dark", icon: <Moon size={20} />, label: "Sombre" },
                      { id: "system", icon: <Monitor size={20} />, label: "Système" },
                    ].map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, theme: theme.id })}
                        className={`flex flex-col items-center gap-4 p-6 rounded-[2rem] border transition-all ${
                          formData.theme === theme.id
                            ? "bg-foreground/10 border-blue-500/50 text-foreground shadow-lg dark:shadow-xl shadow-blue-500/10 dark:shadow-blue-500/20"
                            : "bg-foreground/5 border-foreground/10 text-muted hover:text-foreground hover:bg-foreground/10"
                        }`}
                      >
                        <div className={formData.theme === theme.id ? "text-blue-500 dark:text-blue-400" : "text-current"}>
                          {theme.icon}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest">{theme.label}</span>
                        {formData.theme === theme.id && (
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                            <Check size={12} className="text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-8 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <button 
                onClick={handleLogout}
                type="button"
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-red-500/80 hover:text-red-500 transition-colors"
              >
                <LogOut size={14} /> Se déconnecter
              </button>
              <Button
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
