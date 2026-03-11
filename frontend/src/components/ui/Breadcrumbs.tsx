"use client";

import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOCK_CHANNELS, MOCK_EVENTS } from "@/lib/mockData";

export const Breadcrumbs = () => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0 || pathname === "/feed") return null;

  const getLabel = (segment: string, index: number) => {
    // Check if previous segment implies a dynamic object
    const prevSegment = segments[index - 1];

    if (prevSegment === "channel") {
      return MOCK_CHANNELS.find((c) => c.id === segment)?.name || "Canal";
    }
    if (prevSegment === "events") {
      return MOCK_EVENTS.find((e) => e.id === segment)?.title || "Événement";
    }
    if (prevSegment === "scoop") {
      return `Scoop #${segment.slice(0, 4)}`;
    }

    // Static mapping
    const labels: Record<string, string> = {
      feed: "Accueil",
      explore: "Explorer",
      channels: "Canaux",
      events: "Événements",
      notifications: "Notifications",
      search: "Recherche",
      settings: "Réglages",
      dashboard: "Dashboard",
      admin: "Administration",
      moderation: "Modération",
      users: "Utilisateurs",
    };

    return (
      labels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1)
    );
  };

  return (
    <nav className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-muted mb-8 px-2">
      <Link
        href="/feed"
        className="hover:text-blue-500 transition-colors flex items-center gap-2"
      >
        <Home size={14} />
      </Link>

      {segments.map((segment, i) => {
        const href = `/${segments.slice(0, i + 1).join("/")}`;
        const isLast = i === segments.length - 1;
        const label = getLabel(segment, i);

        // Skip "channel", "events", "scoop" parents if they are followed by an ID
        if (
          ["channel", "events", "scoop"].includes(segment) &&
          segments[i + 1]
        ) {
          return (
            <div key={href} className="flex items-center gap-3">
              <ChevronRight size={12} className="text-muted" />
              <Link
                href={
                  segment === "channel"
                    ? "/channels"
                    : segment === "events"
                      ? "/events"
                      : "/feed"
                }
                className="hover:text-foreground transition-colors"
              >
                {segment === "channel"
                  ? "Canaux"
                  : segment === "events"
                    ? "Événements"
                    : "Hub"}
              </Link>
            </div>
          );
        }

        return (
          <div key={href} className="flex items-center gap-3">
            <ChevronRight size={12} className="text-muted" />
            {isLast ? (
              <span className="text-foreground truncate max-w-[200px]">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="hover:text-foreground transition-colors"
              >
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};
