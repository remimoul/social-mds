"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Camera,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  Palette,
  Save,
  Shield,
  User,
  Wifi,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { RoleBadge } from "@/components/ui/RoleBadge";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const router = useRouter();
  const { user, isMdsWifi } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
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
        className={`mx-auto min-h-screen transition-all duration-500 max-w-5xl py-24 px-6 ${isExpanded ? "lg:ml-[340px] xl:mx-auto" : "mx-auto"}`}
      >
        <header className="mb-16 space-y-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Retour
            </span>
          </button>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
            Réglages <br />
            <span className="font-light text-white/40">du compte.</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Navigation Sidebar */}
          <aside className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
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

          {/* Main Content Area */}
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
                    <div className="relative group cursor-pointer">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center text-4xl font-black text-white border border-white/10 shadow-inner">
                        {user?.avatar}
                      </div>
                      <div className="absolute inset-0 rounded-[2.5rem] bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera size={24} />
                      </div>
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

                  <div className="space-y-6">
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
                        <span className="text-sm font-bold">
                          {user?.campus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/10 space-y-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${isMdsWifi ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}
                      >
                        <Wifi size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest">
                          Statut Réseau
                        </p>
                        <p className="text-[10px] font-bold text-white/40">
                          {isMdsWifi
                            ? "Connecté au WiFi MyDigitalSchool"
                            : "Hors réseau MDS (Restriction activée)"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "Notifs" && (
                <div className="space-y-6">
                  {[
                    {
                      title: "Nouveaux Scoops",
                      desc: "Recevoir une notification quand un scoop est publié sur mon campus.",
                    },
                    {
                      title: "Interactions",
                      desc: "Notifications pour les likes, commentaires et partages.",
                    },
                    {
                      title: "Messages Privés",
                      desc: "Alertes pour les nouvelles discussions directes.",
                    },
                    {
                      title: "Infos Campus",
                      desc: "Annonces officielles de l'école et du BDE.",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-6 rounded-[2rem] hover:bg-white/[0.02] transition-colors group"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-black uppercase tracking-tight">
                          {item.title}
                        </p>
                        <p className="text-xs text-white/20 italic">
                          {item.desc}
                        </p>
                      </div>
                      <div className="w-12 h-6 rounded-full bg-blue-600 p-1 flex justify-end cursor-pointer">
                        <div className="w-4 h-4 rounded-full bg-white shadow-xl" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-[10px] font-bold text-white/10 uppercase tracking-widest">
                  Dernière modification : Aujourd&apos;hui
                </p>
                <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10">
                  <Save size={16} /> Enregistrer
                </button>
              </div>
            </motion.div>

            <div className="text-center">
              <button className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500/40 hover:text-red-500 transition-colors">
                Désactiver le compte
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
