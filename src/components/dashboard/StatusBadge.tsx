"use client";

import { cn } from "@/lib/utils";

type Status = "VISIBLE" | "PENDING" | "REJECTED";

export const StatusBadge = ({ status }: { status: Status }) => {
  const config = {
    VISIBLE: {
      label: "Visible",
      classes: "bg-green-500/10 text-green-500 border-green-500/20",
    },
    PENDING: {
      label: "En attente",
      classes: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    },
    REJECTED: {
      label: "Rejeté",
      classes: "bg-red-500/10 text-red-500 border-red-500/20",
    },
  };

  const { label, classes } = config[status] || config.PENDING;

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm",
        classes,
      )}
    >
      {label}
    </span>
  );
};
