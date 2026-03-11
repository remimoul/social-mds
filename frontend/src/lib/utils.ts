import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUserName(name: string | undefined): string {
  if (!name) return "Utilisateur";
  return name.split(" ")[0];
}

export function formatRelativeDate(date: string | Date): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return "à l'instant";

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `il y a ${diffInMinutes} min`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `il y a ${diffInHours} h`;

  // More than 24h: return absolute date
  return past.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: past.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}
