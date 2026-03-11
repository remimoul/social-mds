"use client";

import { Github, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { Icon: Github, href: "https://github.com", label: "Github" },
  ];

  return (
    <footer className="w-full py-12 px-6 border-t border-foreground/5 bg-background/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black tracking-tighter text-foreground">
              MY DIGITAL SCOOP
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 text-[8px] font-black uppercase tracking-widest border border-blue-500/20">
              v1.0
            </span>
          </div>
          <p className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">
            © {currentYear} MyDigitalSchool. Tous droits réservés.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-muted">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Confidentialité
            </Link>
            <Link
              href="/legal"
              className="hover:text-foreground transition-colors"
            >
              Mentions Légales
            </Link>
            <Link
              href="/support"
              className="hover:text-foreground transition-colors"
            >
              Support
            </Link>
          </div>
          <div className="h-4 w-[1px] bg-black/5 dark:bg-white/10 hidden md:block" />
          <div className="flex gap-4">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/10 transition-all"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
