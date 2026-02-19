"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Shield, Compass } from "lucide-react";
import { useState, useEffect } from "react";

const EnhancedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
      <div className="bg-pattern" />
      
      <motion.div
        animate={{
          x: [-150, 150, -150],
          y: [-100, 100, -100],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="studio-light-1 top-[-20%] left-[-10%]"
      />
      
      <motion.div
        animate={{
          x: [150, -150, 150],
          y: [100, -100, 100],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }}
        className="studio-light-2 bottom-[-20%] right-[-10%]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent dark:from-transparent" />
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
    <main className="relative min-h-screen flex flex-col items-center justify-center pt-40 pb-20 px-6">
      <EnhancedBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Hero Content */}
          <div className="space-y-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-card mb-10 border-slate-300/50 dark:border-white/10 shadow-sm bg-white/40 dark:bg-white/5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-600"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-slate-400">
                  Live Campus Scoop
                </span>
              </div>
              
              <h1 className="text-7xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.8] mb-10 text-slate-950 dark:text-white">
                Le campus, <br />
                <span className="text-slate-400 dark:opacity-40 font-light">sans filtre.</span>
              </h1>
              
              <p className="text-slate-900 dark:text-slate-400 text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed font-bold italic">
                L&apos;endroit où tout se partage, des scoops aux bons plans, rien que pour nous à la MDS.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4"
            >
              {[
                { icon: <MapPin size={20} />, text: "WiFi MDS Only" },
                { icon: <Shield size={20} />, text: "IA Moderated" },
                { icon: <Compass size={20} />, text: "Direct Access" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 px-6 py-4 rounded-3xl glass-card text-sm font-black text-slate-950 dark:text-slate-200 border-slate-300/50 dark:border-white/10 shadow-md bg-white/60 dark:bg-white/5">
                  <span className="text-slate-600 dark:text-slate-500">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Access Portal */}
          <motion.div
            id="portal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-10 lg:p-12 max-w-md mx-auto relative overflow-hidden group border-slate-300/50 dark:border-white/10 shadow-2xl dark:shadow-none bg-white/80 dark:bg-slate-900/40">
              <div className="relative z-10">
                <h2 className="text-3xl font-black mb-2 text-slate-950 dark:text-white tracking-tight text-center lg:text-left">Accès Réseau</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 text-sm font-bold italic text-center lg:text-left underline underline-offset-4 decoration-amber-500/30">
                  Email académique requis
                </p>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Connexion">
                  <div className="space-y-3">
                    <label
                      htmlFor="email"
                      className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 ml-1"
                    >
                      Identifiant Campus
                    </label>
                    <input
                      type="email"
                      id="email"
                      autoComplete="email"
                      placeholder={placeholder}
                      className="glass-input w-full rounded-full px-8 py-4 text-slate-950 dark:text-white placeholder:text-slate-400 font-bold text-sm shadow-inner border-slate-300/50"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black py-3.5 transition-all hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-3 text-xs shadow-xl shadow-slate-900/20 dark:shadow-none"
                  >
                    Entrer dans le Scoop
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>

                <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/[0.05] flex justify-end items-center text-[10px] text-slate-500 dark:text-slate-400 tracking-widest font-black uppercase">
                  <a href="#" className="hover:text-blue-600 transition-colors underline underline-offset-4">Legal</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
