"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AuthProvider } from "@/context/AuthContext";
import { ModalProvider } from "@/context/ModalContext";
import { ToastProvider } from "@/context/ToastContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const showHeaderFooter =
    pathname === "/" ||
    pathname === "/legal" ||
    pathname === "/privacy" ||
    pathname === "/support";

  return (
    <html lang="fr" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#020617] text-white selection:bg-blue-500/30 overflow-x-hidden`}
      >
        <div className="relative z-10 flex flex-col min-h-screen">
          <AuthProvider>
            <ToastProvider>
              <ModalProvider>
                {showHeaderFooter && <Header />}
                <main className="flex-grow">{children}</main>
                {showHeaderFooter && <Footer />}
              </ModalProvider>
            </ToastProvider>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
