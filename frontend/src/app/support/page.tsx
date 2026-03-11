"use client";

import { motion } from "framer-motion";
import {
  Book,
  ExternalLink,
  LifeBuoy,
  Mail,
  MessageCircle,
  Search,
} from "lucide-react";
import Link from "next/link";
import { MainLayout } from "@/components/layouts/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";

export default function SupportPage() {
  const faq = [
    {
      q: "Comment puis-je poster un scoop ?",
      a: "Pour poster un scoop, vous devez être connecté au WiFi du campus MyDigitalSchool si vous êtes un étudiant. Les membres VIP peuvent poster de n'importe où.",
    },
    {
      q: "Qu'est-ce que le système MagicLink ?",
      a: "C'est un moyen de connexion sans mot de passe. Vous recevez un lien unique par email qui vous connecte instantanément.",
    },
    {
      q: "Mon scoop est en attente de modération, pourquoi ?",
      a: "Notre IA a peut-être détecté du contenu nécessitant une vérification manuelle par Alain, notre modérateur principal.",
    },
  ];

  return (
    <MainLayout maxWidth="max-w-4xl">
      <PageHeader
        title="Support"
        subtitle="Centre d'aide MyDigitalScoop"
        showBackButton={false}
      />

      <div className="px-6 py-10 space-y-16">
        {/* Help Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-foreground/10 bg-blue-500/5 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <LifeBuoy className="text-blue-500" size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black uppercase tracking-tight text-foreground">
                Besoin d'aide ?
              </h3>
              <p className="text-xs text-muted font-medium leading-relaxed">
                Notre équipe est disponible pour répondre à toutes vos questions
                techniques ou fonctionnelles.
              </p>
            </div>
            <Link
              href="mailto:support@mydigitalschool.com"
              className="flex items-center gap-2 text-xs font-black text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors"
            >
              Contacter le support <ExternalLink size={14} />
            </Link>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] border border-foreground/10 bg-purple-500/5 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Book className="text-purple-500" size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black uppercase tracking-tight text-foreground">
                Documentation
              </h3>
              <p className="text-xs text-muted font-medium leading-relaxed">
                Consultez notre guide complet pour maîtriser toutes les
                fonctionnalités de MyDigitalScoop.
              </p>
            </div>
            <Link
              href="/docs"
              className="text-xs font-black text-purple-500 uppercase tracking-widest hover:text-purple-400 transition-colors inline-flex items-center gap-2"
            >
              Lire le guide <ExternalLink size={14} />
            </Link>
          </div>
        </div>

        {/* Search FAQ */}
        <div className="relative group max-w-2xl mx-auto">
          <Search
            className="absolute left-6 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder="Rechercher dans la FAQ..."
            className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-foreground outline-none shadow-xl border border-foreground/10 bg-foreground/[0.02]"
          />
        </div>

        {/* FAQ List */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-muted">
              Questions Fréquentes
            </h2>
            <div className="flex-grow h-px bg-gradient-to-r from-foreground/10 to-transparent" />
          </div>

          <div className="space-y-4">
            {faq.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-[2rem] border border-foreground/10 hover:bg-foreground/[0.01] transition-all"
              >
                <h4 className="text-sm font-black uppercase tracking-tight text-foreground mb-3 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {item.q}
                </h4>
                <p className="text-xs text-muted font-medium leading-relaxed ml-4.5">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Footer */}
        <div className="py-12 border-t border-foreground/5 flex flex-col items-center text-center space-y-6">
          <div className="flex gap-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center text-muted">
                <Mail size={24} />
              </div>
              <p className="text-[10px] font-black uppercase text-muted tracking-widest">
                Email
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center text-muted">
                <MessageCircle size={24} />
              </div>
              <p className="text-[10px] font-black uppercase text-muted tracking-widest">
                Chat
              </p>
            </div>
          </div>
          <p className="text-xs text-muted/60 font-medium italic">
            Réponse moyenne en moins de 2 heures.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
