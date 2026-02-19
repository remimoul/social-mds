"use client";

import {
  Ban,
  ChevronLeft,
  Download,
  Filter,
  Mail,
  MoreHorizontal,
  Search,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const MOCK_USERS = [
  {
    id: "u1",
    name: "Alain Admin",
    email: "alain.admin@mydigitalschool.com",
    role: "ADMIN",
    status: "Active",
    joinDate: "12 Jan 2026",
  },
  {
    id: "u2",
    name: "Rémi Moul",
    email: "remi.m@mydigitalschool.com",
    role: "VIP",
    status: "Active",
    joinDate: "15 Jan 2026",
  },
  {
    id: "u3",
    name: "Sophie Dev",
    email: "sophie.d@mydigitalschool.com",
    role: "SIMPLE",
    status: "Active",
    joinDate: "18 Jan 2026",
  },
  {
    id: "u4",
    name: "Marc BDE",
    email: "marc.bde@mydigitalschool.com",
    role: "VIP",
    status: "Warning",
    joinDate: "20 Jan 2026",
  },
  {
    id: "u5",
    name: "Lucie K.",
    email: "lucie.k@mydigitalschool.com",
    role: "SIMPLE",
    status: "Banned",
    joinDate: "22 Jan 2026",
  },
];

export default function UsersManagementPage() {
  const [search, setSearch] = useState("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-green-400 bg-green-400/10";
      case "Warning":
        return "text-amber-400 bg-amber-400/10";
      case "Banned":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-white/40 bg-white/5";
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 shadow-none">
              <Users size={14} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                Communauté
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-none">
              Gestion <br />
              <span className="font-light text-white/40">membres.</span>
            </h1>
          </div>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full glass-card border-white/10 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-all">
              <Download size={14} /> Export CSV
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-zinc-200 transition-all">
              <UserCheck size={14} /> Inviter VIP
            </button>
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow group">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Rechercher un membre par nom ou email..."
            className="glass-input w-full rounded-2xl py-4 pl-14 pr-6 text-sm font-medium text-white outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-4 rounded-2xl glass-card border-white/10 text-xs font-bold text-white/60">
          <Filter size={16} /> Filtres
        </button>
      </div>

      {/* User Table */}
      <div className="glass-card rounded-[3rem] border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  Utilisateur
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  Rôle
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  Statut
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  Membre depuis
                </th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center font-black text-xs border border-white/5">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {user.name}
                        </p>
                        <p className="text-[10px] text-white/30 font-medium">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={`text-[9px] font-black px-2 py-1 rounded-md border ${
                        user.role === "ADMIN"
                          ? "text-red-400 border-red-400/20 bg-red-400/5"
                          : user.role === "VIP"
                            ? "text-blue-400 border-blue-400/20 bg-blue-400/5"
                            : "text-white/40 border-white/10"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={`text-[9px] font-black px-2.5 py-1 rounded-full ${getStatusColor(user.status)}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-[11px] font-medium text-white/40">
                    {user.joinDate}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                        title="Envoyer mail"
                      >
                        <Mail size={16} />
                      </button>
                      <button
                        className="p-2 rounded-lg hover:bg-red-500/10 text-white/40 hover:text-red-500 transition-colors"
                        title="Bannir"
                      >
                        <Ban size={16} />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
