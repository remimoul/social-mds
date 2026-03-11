"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Ban, Download, Filter, Mail, Search, UserCheck } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { CampusBadge } from "@/components/ui/CampusBadge";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { PageHeader } from "@/components/ui/PageHeader";
import { UserMenu } from "@/components/ui/UserMenu";
import { useToast } from "@/context/ToastContext";

const MOCK_USERS = [
  {
    id: "u1",
    displayName: "Alain MARQUAND",
    email: "alain.admin@mydigitalschool.com",
    role: "ADMIN",
    status: "Active",
    joinDate: "12 Jan 2026",
    campus: "Paris",
  },
  {
    id: "u2",
    displayName: "Rémi MOUL",
    email: "remi.m@mydigitalschool.com",
    role: "VIP",
    status: "Active",
    joinDate: "15 Jan 2026",
    campus: "Paris",
  },
  {
    id: "u3",
    displayName: "Sophie BERTRAND",
    email: "sophie.d@mydigitalschool.com",
    role: "SIMPLE",
    status: "Active",
    joinDate: "18 Jan 2026",
    campus: "Lyon",
  },
  {
    id: "u4",
    displayName: "Marc DUPONT",
    email: "marc.bde@mydigitalschool.com",
    role: "VIP",
    status: "Warning",
    joinDate: "20 Jan 2026",
    campus: "Bordeaux",
  },
  {
    id: "u5",
    displayName: "Lucie KOSMANN",
    email: "lucie.k@mydigitalschool.com",
    role: "SIMPLE",
    status: "Banned",
    joinDate: "22 Jan 2026",
    campus: "Lille",
  },
];

export default function UsersManagementPage() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeRole, setActiveRole] = useState("Tous");
  const [confirmBan, setConfirmBan] = useState<{
    isOpen: boolean;
    user: (typeof MOCK_USERS)[0] | null;
  }>({
    isOpen: false,
    user: null,
  });
  const { showToast } = useToast();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Active":
        return "emerald";
      case "Warning":
        return "amber";
      case "Banned":
        return "red";
      default:
        return "glass";
    }
  };

  const handleBan = () => {
    if (confirmBan.user) {
      showToast(
        `Utilisateur ${confirmBan.user.displayName} banni de la plateforme.`,
        "error",
      );
      setConfirmBan({ isOpen: false, user: null });
    }
  };

  const filteredUsers = MOCK_USERS.filter((u) => {
    const matchesSearch =
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = activeRole === "Tous" || u.role.includes(activeRole);
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-12 pb-20">
      <PageHeader
        title="Membres"
        subtitle="Contrôle d'Identité & Communauté"
        className="[&_h1]:text-3xl lg:[&_h1]:text-4xl [&_p]:text-xs [&_p]:tracking-[0.3em]"
        showBackButton={false}
        action={
          <div className="flex items-center gap-3 p-1.5 rounded-2xl glass-card border border-foreground/10 bg-foreground/5">
            <button
              type="button"
              className="p-2.5 rounded-xl hover:bg-foreground/10 text-muted hover:text-foreground transition-all"
              title="Exporter les données"
            >
              <Download size={18} />
            </button>
            <div className="w-px h-6 bg-foreground/10" />
            <button
              type="button"
              onClick={() => showToast("Invitation envoyée.", "success")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20"
            >
              <UserCheck size={14} /> Inviter VIP
            </button>
          </div>
        }
      />

      <ConfirmModal
        isOpen={confirmBan.isOpen}
        onClose={() => setConfirmBan({ isOpen: false, user: null })}
        onConfirm={handleBan}
        title="Bannir l'utilisateur ?"
        description={`Êtes-vous sûr de vouloir bannir ${confirmBan.user?.displayName} ? Il ne pourra plus accéder à la plateforme.`}
        confirmText="Bannir"
        variant="danger"
      />

      {/* Stats Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Membres", value: "1,248" },
          { label: "Nouveaux (30j)", value: "84" },
          { label: "Alertes", value: "12" },
          { label: "Bannis", value: "3" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-card p-6 rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all group"
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-1 group-hover:text-foreground/80 transition-colors">
              {stat.label}
            </p>
            <p className="text-3xl font-black text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Enhanced Toolbar */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow max-w-xl group w-full">
            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
              size={20}
            />
            <input
              type="text"
              placeholder="Rechercher un membre, un email, un campus..."
              className="glass-input w-full rounded-full py-5 pl-16 pr-8 text-sm font-medium text-foreground placeholder:text-muted outline-none shadow-lg dark:shadow-xl border border-foreground/10 bg-foreground/[0.02]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-3 px-8 py-5 rounded-full border transition-all text-[10px] font-black uppercase tracking-widest w-full md:w-auto justify-center ${
              showFilters
                ? "bg-foreground text-background border-foreground shadow-lg dark:shadow-xl scale-105"
                : "glass-card border-foreground/10 text-muted hover:text-foreground hover:bg-foreground/5"
            }`}
          >
            <Filter size={16} />{" "}
            {showFilters ? "Masquer Filtres" : "Filtres Avancés"}
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-8 rounded-[2.5rem] glass-card border border-foreground/10 bg-foreground/[0.02] flex flex-wrap gap-10">
                <div className="space-y-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted">
                    Filtrer par Rôle
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Tous", "ADMIN", "VIP", "SIMPLE"].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setActiveRole(role)}
                        className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          activeRole === role
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                            : "bg-foreground/5 border border-foreground/10 text-muted hover:text-foreground"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted">
                    Trier par
                  </p>
                  <div className="flex gap-2">
                    {["Plus récent", "Plus ancien", "Ordre Alpha"].map(
                      (sort) => (
                        <button
                          key={sort}
                          type="button"
                          className="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-foreground/5 border border-foreground/10 text-muted hover:text-foreground transition-all"
                        >
                          {sort}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Table */}
      <div className="glass-card rounded-[3rem] border border-foreground/10 overflow-hidden shadow-lg dark:shadow-2xl bg-foreground/[0.01]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-foreground/10 bg-foreground/[0.02]">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                  Utilisateur
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                  Campus & Rôle
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                  Statut
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user) => (
                  <motion.tr
                    key={user.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-b border-foreground/10 hover:bg-foreground/[0.03] transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 border border-foreground/10 flex items-center justify-center font-black text-sm text-white shadow-lg shrink-0 group-hover:scale-110 group-hover:border-blue-500/50 transition-all duration-500">
                          {user.displayName[0]}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-black text-foreground uppercase tracking-tight truncate group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                            {user.displayName}
                          </p>
                          <p className="text-[10px] text-muted font-medium truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col items-start gap-1">
                        <CampusBadge campus={user.campus} size="sm" />
                        <span className="text-[9px] font-bold text-muted uppercase ml-1">
                          {user.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <Badge variant={getStatusVariant(user.status)} size="xs">
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                        <button
                          type="button"
                          className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 text-muted hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-500/10 dark:hover:bg-blue-400/10 transition-all flex items-center justify-center shadow-lg"
                          title="Message"
                        >
                          <Mail size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmBan({ isOpen: true, user })}
                          className="p-3 rounded-xl bg-foreground/5 border border-foreground/10 text-muted hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center shadow-lg"
                          title="Bannir"
                        >
                          <Ban size={16} />
                        </button>
                        <UserMenu
                          userName={user.displayName}
                          onAction={(action) => {
                            if (action === "ban")
                              setConfirmBan({ isOpen: true, user });
                            else if (action === "warn")
                              showToast(
                                `Avertissement envoyé à ${user.displayName}`,
                                "warning",
                              );
                            else
                              showToast(`Action ${action} en cours...`, "info");
                          }}
                        />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
