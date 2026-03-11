"use client";

import {
  AlertTriangle,
  AtSign,
  Mail,
  Plus,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/context/ToastContext";

export default function AdminSettingsPage() {
  const [bannedWords, setBannedWords] = useState([
    { word: "arnaque", severity: 3 },
    { word: "nul", severity: 1 },
    { word: "spam", severity: 2 },
    { word: "argent", severity: 2 },
    { word: "haine", severity: 3 },
  ]);

  const [authorizedEmails, setAuthorizedEmails] = useState([
    "alain.admin@mydigitalschool.com",
    "remi.m@mydigitalschool.com",
    "sophie.d@mydigitalschool.com",
    "contact@mds.fr",
  ]);

  const [newWord, setNewWord] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const { showToast } = useToast();

  const addWord = () => {
    if (newWord.trim()) {
      setBannedWords([
        ...bannedWords,
        { word: newWord.trim().toLowerCase(), severity: 2 },
      ]);
      setNewWord("");
      showToast("Mot ajouté aux filtres.", "success");
    }
  };

  const addEmail = () => {
    if (
      newEmail.trim() &&
      (newEmail.includes("@mydigitalschool.com") ||
        newEmail.includes("@mds.fr"))
    ) {
      setAuthorizedEmails([...authorizedEmails, newEmail.trim()]);
      setNewEmail("");
      showToast("Email ajouté à la whitelist.", "success");
    } else {
      showToast("Email académique invalide.", "error");
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <PageHeader
        title="Système"
        subtitle="Sécurité & Accès Pulse"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <Badge variant="emerald" pulse>
            IA Active
          </Badge>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Section: Access Control (Mailing List) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Mail className="text-blue-400" size={16} />
              </div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                Whitelist Académique
              </h2>
            </div>
            <span className="text-[10px] font-black text-muted uppercase tracking-widest">
              {authorizedEmails.length} Entrées
            </span>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] border border-foreground/10 space-y-8 bg-foreground/[0.02] shadow-lg dark:shadow-2xl">
            <div className="relative group">
              <input
                type="email"
                placeholder="prenom.nom@mydigitalschool.com"
                className="glass-input w-full rounded-full py-5 pl-8 pr-20 text-sm font-medium text-foreground placeholder:text-muted outline-none shadow-lg dark:shadow-xl border border-foreground/10 bg-foreground/[0.02]"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addEmail()}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={addEmail}
                  className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-500 transition-all active:scale-95"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
              {authorizedEmails.map((email) => {
                const isMds = email.endsWith("@mds.fr");
                return (
                  <div
                    key={email}
                    className="flex items-center justify-between p-4 rounded-2xl bg-foreground/[0.02] border border-foreground/10 group hover:border-foreground/20 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${isMds ? "bg-purple-500/10 border-purple-500/20 text-purple-500 dark:text-purple-400" : "bg-blue-500/10 border-blue-500/20 text-blue-500 dark:text-blue-400"}`}
                      >
                        <AtSign size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground/90 truncate">
                          {email}
                        </p>
                        <p className="text-[8px] font-black uppercase tracking-widest text-muted">
                          {isMds ? "Domaine Staff" : "Domaine Étudiant"}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthorizedEmails(
                          authorizedEmails.filter((e) => e !== email),
                        );
                        showToast("Email retiré.", "info");
                      }}
                      className="p-2.5 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-500/10 text-muted hover:text-red-500 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section: Safety Filters (Banned Words) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <ShieldAlert className="text-amber-400" size={16} />
              </div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted">
                Dictionnaire des Filtres
              </h2>
            </div>
            <span className="text-[10px] font-black text-muted uppercase tracking-widest">
              {bannedWords.length} Mots
            </span>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] border border-foreground/10 space-y-8 bg-foreground/[0.02] shadow-lg dark:shadow-2xl">
            <div className="relative group">
              <input
                type="text"
                placeholder="Ajouter un mot ou une expression..."
                className="glass-input w-full rounded-full py-5 pl-8 pr-20 text-sm font-medium text-foreground placeholder:text-muted outline-none shadow-lg dark:shadow-xl border border-foreground/10 bg-foreground/[0.02]"
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addWord()}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={addWord}
                  className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-lg hover:bg-amber-500 transition-all active:scale-95"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {bannedWords.map((item) => (
                <div
                  key={item.word}
                  className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl border transition-all group ${
                    item.severity === 3
                      ? "bg-red-500/10 border-red-500/20"
                      : item.severity === 2
                        ? "bg-amber-500/10 border-amber-500/20"
                        : "bg-foreground/5 border-foreground/10"
                  }`}
                >
                  <span
                    className={`text-xs font-black uppercase tracking-tight ${
                      item.severity === 3
                        ? "text-red-500 dark:text-red-400"
                        : item.severity === 2
                          ? "text-amber-500 dark:text-amber-400"
                          : "text-muted"
                    }`}
                  >
                    {item.word}
                  </span>
                  <div className="w-px h-3 bg-foreground/10" />
                  <button
                    type="button"
                    onClick={() => {
                      setBannedWords(
                        bannedWords.filter((bw) => bw.word !== item.word),
                      );
                      showToast("Filtre supprimé.", "info");
                    }}
                    className="text-muted hover:text-foreground transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-foreground/10">
              <div className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-foreground/[0.03] border border-foreground/10">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="text-amber-500" size={20} />
                </div>
                <p className="text-[10px] font-bold leading-relaxed text-muted uppercase tracking-widest">
                  Les termes avec un contour{" "}
                  <span className="text-red-500 font-black">rouge</span>{" "}
                  activent le rejet automatique immédiat. Les autres placent le
                  scoop en{" "}
                  <span className="text-amber-500 font-black">
                    revue manuelle
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
