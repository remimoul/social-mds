"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Loader2,
  Mail,
  MapPin,
  RefreshCw,
  Shield,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useToast } from "@/context/ToastContext";

const StimulatingBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none bg-[#02040a]">
      {/* Deep Mesh Gradient - Saphir & Teal */}
      <motion.div
        animate={{
          x: [-100, 100, -100],
          y: [-50, 150, -50],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-blue-900/30 blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          x: [100, -150, 100],
          y: [150, -50, 150],
          scale: [1.2, 1, 1.2],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-teal-900/20 blur-[120px] rounded-full"
      />

      {/* Dynamic Light Streaks */}
      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [0.8, 1.1, 0.8],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 w-[40vw] h-[40vw] bg-blue-500/10 blur-[100px] rounded-full"
      />

      {/* Subtle Grain for Professional Finish */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay bg-[url('https://transparenttextures.com/patterns/asfalt-dark.png')]" />
    </div>
  );
};

const HomeContent = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [placeholder, setPlaceholder] = useState("");
  const [email, setEmail] = useState("");
  const [authState, setAuthState] = useState<
    "IDLE" | "SENT" | "VERIFYING" | "ERROR"
  >("IDLE");
  const fullText = "prenom.nom@mydigitalschool.com";

  const handleVerifyToken = (t: string) => {
    setAuthState("VERIFYING");
    // Simulate API verification
    setTimeout(() => {
      if (t === "valid-token") {
        showToast("Connexion réussie ! Bienvenue.", "success");
        router.push("/feed");
      } else {
        setAuthState("ERROR");
        showToast("Lien invalide ou expiré.", "error");
      }
    }, 2000);
  };

  useEffect(() => {
    if (token) {
      handleVerifyToken(token);
    }
  }, [token]);

  const handleSendMagicLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@mydigitalschool.com") && !email.includes("@mds.fr")) {
      showToast("Email académique requis.", "error");
      return;
    }

    setAuthState("VERIFYING"); // Show loader first
    setTimeout(() => {
      setAuthState("SENT");
      showToast("MagicLink envoyé ! Vérifie tes mails.", "info");
    }, 1500);
  };

  useEffect(() => {
    let currentText = "";
    let index = 0;
    let isDeleting = false;

    const type = () => {
      const speed = isDeleting ? 50 : 100;
      if (!isDeleting && index < fullText.length) {
        currentText += fullText[index];
        index++;
      } else if (isDeleting && index > 0) {
        currentText = currentText.slice(0, -1);
        index--;
      } else {
        isDeleting = !isDeleting;
        setTimeout(type, 2000);
        return;
      }
      setPlaceholder(currentText);
      setTimeout(type, speed);
    };

    const timeout = setTimeout(type, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-20 px-6 overflow-hidden">
      <StimulatingBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Side: Hero */}
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-card mb-6 border-white/20 bg-white/5 shadow-2xl">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">
                  Campus Live Scoop
                </span>
              </div>

              <h1 className="text-6xl lg:text-[7rem] font-black tracking-tighter leading-[0.8] mb-8 text-white">
                Le campus, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/40 to-white/10 font-light italic">
                  sans filtre.
                </span>
              </h1>

              <p className="text-white/60 text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                L&apos;endroit où tout se partage, des scoops aux bons plans,
                rien que pour nous à la MDS.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4"
            >
              {[
                { icon: <MapPin size={18} />, text: "WiFi MDS Only" },
                { icon: <Shield size={18} />, text: "IA Moderated" },
                { icon: <Compass size={18} />, text: "Direct Access" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 px-7 py-4 rounded-full glass-card text-sm font-black text-white/90 border-white/10 hover:bg-white/10 transition-all duration-500 group whitespace-nowrap"
                >
                  <span className="text-blue-400 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  {item.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side: Portal */}
          <motion.div
            id="portal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative"
          >
            <div className="glass-card p-10 lg:p-12 rounded-[60px] max-w-sm mx-auto relative overflow-hidden group shadow-2xl border-white/20">
              <AnimatePresence mode="wait">
                {authState === "IDLE" && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="relative z-10 space-y-8"
                  >
                    <div className="space-y-1 text-center">
                      <h2 className="text-3xl font-black text-white tracking-tight">
                        Accès Réseau
                      </h2>
                      <p className="text-white/40 text-[11px] font-medium italic">
                        Email académique requis
                      </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSendMagicLink}>
                      <div className="relative group/input">
                        <Mail
                          className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-blue-500 transition-colors"
                          size={18}
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={placeholder}
                          className="glass-input w-full rounded-full pl-14 pr-8 py-3.5 text-white placeholder:text-white/20 font-medium text-sm shadow-inner"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="group w-full rounded-full bg-white text-[#020617] font-black py-3.5 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl flex items-center justify-center gap-3 text-xs uppercase tracking-widest"
                      >
                        Recevoir mon MagicLink
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </form>

                    <div className="pt-4 border-t border-white/5 flex justify-center">
                      <Link
                        href="/legal"
                        className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-blue-400 transition-colors underline underline-offset-8 decoration-white/10"
                      >
                        Conditions d&apos;utilisation
                      </Link>
                    </div>
                  </motion.div>
                )}

                {authState === "SENT" && (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative z-10 space-y-8 text-center py-4"
                  >
                    <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto border border-blue-500/20 shadow-2xl shadow-blue-500/10">
                      <Mail size={32} className="text-blue-400" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                        Vérifie tes mails
                      </h2>
                      <p className="text-sm text-white/40 italic font-medium leading-relaxed px-4">
                        Un lien de connexion magique a été envoyé à{" "}
                        <span className="text-white/80 not-italic">
                          {email}
                        </span>
                        .
                      </p>
                    </div>
                    <div className="pt-4 space-y-4">
                      <button
                        type="button"
                        onClick={() => setAuthState("IDLE")}
                        className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors flex items-center justify-center gap-2 mx-auto"
                      >
                        <X size={14} /> Changer d&apos;email
                      </button>
                    </div>
                  </motion.div>
                )}

                {authState === "VERIFYING" && (
                  <motion.div
                    key="verifying"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative z-10 space-y-8 text-center py-12"
                  >
                    <div className="relative w-20 h-20 mx-auto">
                      <Loader2
                        size={80}
                        className="text-blue-500 animate-spin opacity-20 absolute inset-0"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Compass
                          size={32}
                          className="text-blue-400 animate-pulse"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-xl font-black text-white uppercase tracking-widest animate-pulse">
                        Authentification
                      </h2>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                        Accès au réseau Pulse...
                      </p>
                    </div>
                  </motion.div>
                )}

                {authState === "ERROR" && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 space-y-8 text-center py-4"
                  >
                    <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto border border-red-500/20">
                      <Shield size={32} className="text-red-500" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-white uppercase tracking-tight text-red-500">
                        Erreur d&apos;accès
                      </h2>
                      <p className="text-sm text-white/40 italic leading-relaxed">
                        Le lien a expiré ou n&apos;est plus valide.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuthState("IDLE")}
                      className="w-full py-4 rounded-full bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                    >
                      <RefreshCw size={14} /> Réessayer
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#02040a]" />}>
      <HomeContent />
    </Suspense>
  );
}
