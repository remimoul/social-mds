"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Mail,
  MapPin,
  Palette,
  Save,
  Shield,
  User,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const { user, isMdsWifi } = useAuth();
  const [activeSection, setActiveSection] = useState("Profil");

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
      <PageHeader title="Réglages" subtitle="gestion du compte" />

      <div className="px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
                activeSection === section.id
                  ? "glass-card border-white/10 bg-white/5 text-white shadow-xl"
                  : "text-white/30 hover:text-white hover:bg-white/5"
              }`}
            >
              <div
                className={`${activeSection === section.id ? "text-blue-400" : "text-current"}`}
              >
                {section.icon}
              </div>
              <span className="text-xs font-black uppercase tracking-widest">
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
            className="glass-card p-10 rounded-[3rem] border-white/10 shadow-2xl space-y-12"
          >
            {activeSection === "Profil" && (
              <div className="space-y-10">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center text-4xl font-black text-white border border-white/10 shadow-inner">
                    {user?.avatar}
                  </div>
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-2xl font-black uppercase tracking-tight">
                      {user?.name}
                    </h3>
                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
                      <RoleBadge role={user?.type || "STUDENT"} />
                      <span className="text-white/10">•</span>
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
                        @{user?.handle}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/20 ml-4">
                    Biographie
                  </label>
                  <textarea
                    className="w-full glass-input rounded-3xl p-6 min-h-[120px] text-sm font-medium resize-none border-white/5"
                    placeholder="Parle-nous de toi..."
                    defaultValue="Étudiant passionné par le digital et le design. Toujours prêt pour un scoop ! 🚀"
                  />
                </div>
              </div>
            )}

            {activeSection === "Compte" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/20 ml-4">
                      Email
                    </label>
                    <div className="glass-card bg-white/5 border-white/5 p-4 rounded-2xl flex items-center gap-3 opacity-60">
                      <Mail size={18} className="text-white/20" />
                      <span className="text-sm font-bold">{user?.email}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/20 ml-4">
                      Campus actuel
                    </label>
                    <div className="glass-card bg-white/5 border-white/5 p-4 rounded-2xl flex items-center gap-3">
                      <MapPin size={18} className="text-purple-500" />
                      <span className="text-sm font-bold">{user?.campus}</span>
                    </div>
                  </div>
                </div>
                <div
                  className={`p-6 rounded-3xl border flex items-center gap-3 ${isMdsWifi ? "bg-green-500/5 border-green-500/10 text-green-500" : "bg-red-500/5 border-red-500/10 text-red-500"}`}
                >
                  <Wifi size={20} />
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
              </div>
            )}

            <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-[10px] font-bold text-white/10 uppercase tracking-widest">
                Dernière modification : Aujourd&apos;hui
              </p>
              <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10">
                <Save size={16} /> Enregistrer
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
