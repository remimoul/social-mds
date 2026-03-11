"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  MessageSquare,
  ShieldAlert,
  Trash2,
  UserX,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { CampusBadge } from "@/components/ui/CampusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/context/ToastContext";

// --- Types ---
type Severity = "all" | "high" | "medium" | "low";

type FlaggedItem = {
  id: string;
  type: "post" | "comment";
  author: string;
  role: string;
  content: string;
  reason: string;
  confidence: number;
  time: string;
  campus: string;
  severity: Exclude<Severity, "all">;
  tags: string[];
  parentContext?: string; // For comments: content of the parent post
};

const MOCK_FLAGGED: FlaggedItem[] = [
  {
    id: "f1",
    type: "post",
    author: "Inconnu_99",
    role: "B1 Digital",
    content:
      "Ce TP est une arnaque totale, les profs ne servent à rien et le matos est pourri. MDS c'est nul.",
    reason: "Toxic Content / Toxicity",
    confidence: 0.92,
    time: "12m",
    campus: "Lyon",
    severity: "high",
    tags: ["Toxic", "Hate Speech"],
  },
  {
    id: "f4",
    type: "comment",
    author: "AngryUser",
    role: "B2 Digital",
    content:
      "T'es vraiment trop bête de dire ça, retourne en cours au lieu de pleurer.",
    parentContext: "La machine à café du 3ème est ENFIN réparée !...",
    reason: "Harassment",
    confidence: 0.88,
    time: "25m",
    campus: "Paris",
    severity: "high",
    tags: ["Bullying"],
  },
  {
    id: "f2",
    type: "post",
    author: "SpamBot_42",
    role: "VIP (Extérieur)",
    content:
      "ACHETEZ VOS DIPLOMES ICI !!! LIEN DANS LA BIO !!! #MDS #Diplome #Promo",
    reason: "Spam / Advertising",
    confidence: 0.98,
    time: "45m",
    campus: "Paris",
    severity: "high",
    tags: ["Spam", "Bots"],
  },
];

export default function ModerationPage() {
  const [items, setItems] = useState(MOCK_FLAGGED);
  const [filter, setFilter] = useState<Severity>("all");
  const [justifications, setJustifications] = useState<Record<string, string>>(
    {},
  );
  const { showToast } = useToast();

  const handleAction = (id: string, action: string) => {
    const note = justifications[id] || "Aucune note ajoutée";
    setItems(items.filter((item) => item.id !== id));

    if (action === "approve") showToast(`Approuvé. Note: ${note}`, "success");
    if (action === "reject") showToast(`Supprimé. Note: ${note}`, "info");
    if (action === "ban") showToast(`Banni. Note: ${note}`, "error");
    if (action === "warn") showToast(`Averti. Note: ${note}`, "warning");
  };

  const updateJustification = (id: string, text: string) => {
    setJustifications((prev) => ({ ...prev, [id]: text }));
  };

  const filteredItems = items.filter(
    (item) => filter === "all" || item.severity === filter,
  );

  const stats = [
    {
      label: "Signalements IA",
      value: "42",
      icon: ShieldAlert,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      label: "En attente de revue",
      value: items.length.toString(),
      icon: AlertTriangle,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      label: "Actions aujourd'hui",
      value: "128",
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  const filters: { id: Severity; label: string }[] = [
    { id: "all", label: "Tous" },
    { id: "high", label: "Haute Priorité" },
    { id: "medium", label: "Medium" },
  ];

  return (
    <div className="space-y-12 pb-20">
      <PageHeader
        title="Centre de Modération"
        subtitle="Contrôle Pulse & Surveillance IA"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <Badge variant="red" pulse>
            {items.length} Menaces Détectées
          </Badge>
        }
      />

      {/* Quick Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card p-6 rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] flex items-center gap-6"
          >
            <div
              className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center shrink-0`}
            >
              <stat.icon size={28} className={stat.color} />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">
                {stat.value}
              </p>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between border-b border-foreground/10 pb-6">
        <div className="flex gap-3">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f.id
                  ? "bg-foreground text-background shadow-lg dark:shadow-xl"
                  : "text-muted hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-[10px] font-black uppercase tracking-widest text-muted/80 italic">
          Auto-refresh toutes les 30s
        </p>
      </div>

      {/* Decision Queue */}
      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center glass-card rounded-[3rem] border border-foreground/10 border-dashed bg-foreground/[0.01]"
            >
              <CheckCircle2
                className="mx-auto text-emerald-500 mb-6"
                size={64}
              />
              <h3 className="text-xl font-black uppercase tracking-widest text-foreground">
                File vide
              </h3>
              <p className="text-muted text-xs mt-3 uppercase tracking-widest font-bold">
                Tous les contenus sont conformes aux règles MDS.
              </p>
            </motion.div>
          ) : (
            filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: 100 }}
                className="glass-card p-6 lg:p-8 rounded-[2.5rem] border border-foreground/10 flex flex-col lg:flex-row gap-8 items-start group relative overflow-hidden bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all"
              >
                <div
                  className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                    item.severity === "high" ? "bg-red-600" : "bg-amber-500"
                  }`}
                />

                <div className="flex-grow space-y-6 w-full min-w-0">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 border border-foreground/10 flex items-center justify-center font-black text-lg text-white shadow-lg relative shrink-0">
                        {item.author[0]}
                        <div
                          className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-background flex items-center justify-center ${
                            item.type === "post"
                              ? "bg-blue-600"
                              : "bg-purple-600"
                          }`}
                        >
                          {item.type === "post" ? (
                            <MessageSquare size={10} />
                          ) : (
                            <Eye size={10} />
                          )}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-black text-foreground uppercase tracking-tight truncate">
                            {item.author}
                          </h3>
                          <Badge
                            variant={item.type === "post" ? "blue" : "purple"}
                            size="xs"
                            className="scale-90"
                          >
                            {item.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[9px] font-bold text-muted uppercase tracking-widest">
                            {item.role}
                          </span>
                          <span className="text-foreground/20">•</span>
                          <CampusBadge campus={item.campus} size="sm" />
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-1 shrink-0">
                      <div className="flex items-center gap-2 text-red-500 dark:text-red-400 justify-end">
                        <ShieldAlert size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {item.reason}
                        </span>
                      </div>
                      <p className="text-[9px] font-black text-muted uppercase">
                        Score IA: {(item.confidence * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  {item.parentContext && (
                    <div className="p-3 rounded-xl bg-foreground/5 border border-foreground/10">
                      <p className="text-[7px] font-black uppercase tracking-widest text-muted mb-1">
                        En réponse à :
                      </p>
                      <p className="text-[11px] text-foreground/80 italic truncate">
                        &ldquo;{item.parentContext}&rdquo;
                      </p>
                    </div>
                  )}

                  <div className="relative">
                    <p className="text-lg font-medium italic text-foreground/90 leading-relaxed pl-4 border-l-2 border-foreground/10">
                      &ldquo;{item.content}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-2">
                    <textarea
                      placeholder="Note de décision..."
                      value={justifications[item.id] || ""}
                      onChange={(e) =>
                        updateJustification(item.id, e.target.value)
                      }
                      className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-[11px] text-foreground placeholder:text-muted outline-none focus:border-blue-500/50 transition-all min-h-[60px] resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-4 text-[9px] font-black text-muted uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Eye size={12} /> {item.time}
                    </span>
                    <button
                      type="button"
                      className="text-blue-500/80 dark:text-blue-400/80 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                    >
                      Détails
                    </button>
                    <button
                      type="button"
                      className="hover:text-foreground transition-colors"
                    >
                      Historique
                    </button>
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col gap-2 w-full lg:w-44 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleAction(item.id, "approve")}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600/90 text-white font-black text-[9px] uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg"
                  >
                    <CheckCircle2 size={14} /> Approuver
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(item.id, "warn")}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-foreground/5 border border-amber-500/20 text-amber-500 font-black text-[9px] uppercase tracking-widest hover:bg-amber-500/10 transition-all"
                  >
                    <AlertTriangle size={14} /> Avertir
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(item.id, "reject")}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-foreground/5 border border-red-500/20 text-red-500 font-black text-[9px] uppercase tracking-widest hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 size={14} /> Supprimer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(item.id, "ban")}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-foreground/10 border border-foreground/10 text-muted font-black text-[9px] uppercase tracking-widest hover:text-red-500 transition-all"
                  >
                    <UserX size={14} /> Bannir
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
