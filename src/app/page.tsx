"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Send, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="relative z-10 px-6 pt-20 pb-32 mx-auto max-w-7xl">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Hero Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
              Exclusif MyDigitalSchool
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
              Le pouls de ton <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-blue-200 to-purple-400">
                campus en direct.
              </span>
            </h1>
            <p className="mt-6 text-lg text-zinc-400 max-w-lg leading-relaxed">
              Partage tes scoops, tes événements et la vie de ton campus sur le
              réseau social réservé à la communauté MDS.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <MapPin className="text-blue-500" size={20} />
              <span className="text-sm font-medium text-zinc-300">
                Uniquement sur le WiFi MDS
              </span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Shield className="text-purple-500" size={20} />
              <span className="text-sm font-medium text-zinc-300">
                Modération par IA
              </span>
            </div>
          </motion.div>
        </div>

        {/* Login Section */}
        <motion.div
          id="login"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2rem] blur opacity-20" />
          <div className="relative p-8 lg:p-10 rounded-[2rem] bg-zinc-900/50 border border-white/10 backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-2 text-white">
              Prêt à scooper ?
            </h2>
            <p className="text-zinc-400 mb-8 text-sm">
              Entrez votre email MyDigitalSchool pour recevoir votre lien
              magique.
            </p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-500 ml-1"
                >
                  Email Étudiant / Intervenant
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="prenom.nom@mydigitalschool.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-zinc-600 text-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="group w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
              >
                Envoyer le lien magique
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={18}
                />
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <p className="text-xs text-zinc-500 leading-relaxed">
                En continuant, vous acceptez les conditions d&apos;utilisation{" "}
                <br />
                spécifiques au campus MyDigitalSchool.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Features Preview */}
      <div className="mt-32 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <Zap size={24} className="text-yellow-400" />,
            title: "Instantanéité",
            desc: "Partagez ce qui se passe sur le campus en temps réel.",
          },
          {
            icon: <Send size={24} className="text-blue-400" />,
            title: "Liberté maîtrisée",
            desc: "Un espace d'expression libre avec une modération intelligente.",
          },
          {
            icon: <Shield size={24} className="text-purple-400" />,
            title: "Sécurité",
            desc: "Accès réservé aux membres officiels de la communauté MDS.",
          },
        ].map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-[1.5rem] bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold mb-3 text-white">
              {feature.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
