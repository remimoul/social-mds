"use client";

import {
  AlertTriangle,
  AtSign,
  ChevronLeft,
  Mail,
  Plus,
  Settings,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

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
    <div className="pl-40 pr-12 pb-20 pt-24">
      <header className="mb-16 space-y-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group"
        >
          <ChevronLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">
            Retour au Dashboard
          </span>
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-500/10 border border-slate-500/20 text-slate-400 shadow-none">
            <Settings size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              Configuration
            </span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
            Sécurité & <br />
            <span className="font-light text-white/40">accès.</span>
          </h1>
        </div>
      </header>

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
              <button
                onClick={addEmail}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-white text-black hover:bg-blue-500 hover:text-white transition-all shadow-lg"
              >
                <Plus size={18} />
              </button>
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
              <button
                onClick={addWord}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-white text-black hover:bg-amber-500 hover:text-white transition-all shadow-lg"
              >
                <Plus size={18} />
              </button>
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
