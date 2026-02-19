"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, MapPin, Shield } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function Home() {
  const [placeholder, setPlaceholder] = useState("");
  const fullText = "prenom.nom@mydigitalschool.com";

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
              <div className="relative z-10 space-y-8">
                <div className="space-y-1 text-center">
                  <h2 className="text-3xl font-black text-white tracking-tight">
                    Accès Réseau
                  </h2>
                  <p className="text-white/40 text-[11px] font-medium italic">
                    Email académique requis
                  </p>
                </div>

                <form
                  className="space-y-5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="email"
                    placeholder={placeholder}
                    className="glass-input w-full rounded-full px-8 py-3.5 text-white placeholder:text-white/20 font-medium text-sm shadow-inner"
                    required
                  />

                  <button
                    type="submit"
                    className="group w-full rounded-full bg-white text-[#020617] font-black py-3.5 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl flex items-center justify-center gap-3 text-xs uppercase tracking-widest"
                  >
                    Entrer dans le Scoop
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
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
