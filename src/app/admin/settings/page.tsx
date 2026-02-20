"use client";

import { useState } from "react";
import {
  AlertTriangle,
  AtSign,
  Mail,
  Plus,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export default function AdminSettingsPage() {
  const [bannedWords, setBannedWords] = useState([
    { word: "arnaque", severity: 3 },
    { word: "nul", severity: 1 },
    { word: "spam", severity: 2 },
  ]);

  const [authorizedEmails, setAuthorizedEmails] = useState([
    "alain.admin@mydigitalschool.com",
    "remi.m@mydigitalschool.com",
    "sophie.d@mydigitalschool.com",
  ]);

  const [newWord, setNewWord] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const addWord = () => {
    if (newWord.trim()) {
      setBannedWords([
        ...bannedWords,
        { word: newWord.trim().toLowerCase(), severity: 2 },
      ]);
      setNewWord("");
    }
  };

  const addEmail = () => {
    if (newEmail.trim() && newEmail.includes("@mydigitalschool.com")) {
      setAuthorizedEmails([...authorizedEmails, newEmail.trim()]);
      setNewEmail("");
    }
  };

  return (
    <div className="space-y-16">
      <PageHeader title="Configuration" subtitle="Sécurité & Accès" />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        {/* Section: Access Control (Mailing List) */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-400" size={20} />
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">
              Mailing List Officielle
            </h2>
          </div>

          <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-8">
            <div className="relative">
              <input
                type="email"
                placeholder="ajouter.email@mydigitalschool.com"
                className="glass-input w-full rounded-2xl py-4 pl-6 pr-16 text-sm font-medium text-white outline-none"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addEmail()}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Button
                  onClick={addEmail}
                  size="sm"
                  variant="primary"
                  className="w-10 h-10 p-0"
                  icon={<Plus size={18} />}
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
              {authorizedEmails.map((email) => (
                <div
                  key={email}
                  className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <AtSign size={14} className="text-white/20" />
                    <span className="text-sm font-medium text-white/80">
                      {email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAuthorizedEmails(
                        authorizedEmails.filter((e) => e !== email),
                      )
                    }
                    className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/10 text-white/20 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Safety Filters (Banned Words) */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-amber-400" size={20} />
            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">
              Filtres de Sécurité
            </h2>
          </div>

          <div className="glass-card p-8 rounded-[3rem] border-white/10 space-y-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Nouveau mot à filtrer..."
                className="glass-input w-full rounded-2xl py-4 pl-6 pr-16 text-sm font-medium text-white outline-none"
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addWord()}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Button
                  onClick={addWord}
                  size="sm"
                  variant="primary"
                  className="w-10 h-10 p-0"
                  icon={<Plus size={18} />}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {bannedWords.map((item) => (
                <div
                  key={item.word}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 group"
                >
                  <span className="text-xs font-bold text-white/80">
                    {item.word}
                  </span>
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      item.severity === 3
                        ? "bg-red-500 shadow-[0_0_10px_red]"
                        : item.severity === 2
                          ? "bg-amber-500"
                          : "bg-blue-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBannedWords(
                        bannedWords.filter((bw) => bw.word !== item.word),
                      )
                    }
                    className="ml-1 text-white/20 hover:text-white transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/5">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
                <AlertTriangle className="text-amber-500 shrink-0" size={16} />
                <p className="text-[10px] font-medium leading-relaxed text-amber-500/80">
                  Les mots avec une lueur rouge activent le rejet automatique.
                  Les autres placent le scoop en file de modération pour revue
                  manuelle.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
