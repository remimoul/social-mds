"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Send, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <nav className="relative z-50 flex items-center justify-between px-6 py-8 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            MyDigitalScoop
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <a
            href="#login"
            className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium backdrop-blur-md"
          >
            Se connecter
          </a>
        </motion.div>
      </nav>

      <main className="relative z-10 px-6 pt-20 pb-32 mx-auto max-w-7xl">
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
                Partage tes scoops, tes événements et la vie de ton campus sur
                le réseau social réservé à la communauté MDS.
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
              <h2 className="text-2xl font-bold mb-2">Prêt à scooper ?</h2>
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
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-zinc-600"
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
              <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 py-12 border-t border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="text-blue-500" size={20} />
            <span className="font-bold text-zinc-300">MyDigitalScoop</span>
          </div>
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} MyDigitalSchool. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-zinc-400">
            <a
              href="/politique-confidentialite"
              className="hover:text-white transition-colors"
            >
              Confidentialité
            </a>
            <a
              href="/conditions-utilisation"
              className="hover:text-white transition-colors"
            >
              Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
