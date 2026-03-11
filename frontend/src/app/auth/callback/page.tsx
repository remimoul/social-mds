"use client";

import { motion } from "framer-motion";
import { Compass, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const CallbackContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyToken } = useAuth();
  const { showToast } = useToast();
  const token = searchParams.get("token");

  const hasCalled = useRef(false);

  useEffect(() => {
    if (token && !hasCalled.current) {
      hasCalled.current = true;
      verifyToken(token).then((success) => {
        if (success) {
          showToast("Connexion réussie ! Bienvenue.", "success");
          router.push("/feed");
        } else {
          showToast("Lien invalide ou expiré.", "error");
          router.push("/?error=invalid_token");
        }
      });
    } else if (!token) {
      router.push("/");
    }
  }, [token, verifyToken, router, showToast]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#02040a] text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8 text-center"
      >
        <div className="relative w-20 h-20 mx-auto">
          <Loader2
            size={80}
            className="text-blue-500 animate-spin opacity-20 absolute inset-0"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Compass size={32} className="text-blue-400 animate-pulse" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-black uppercase tracking-widest animate-pulse">
            Vérification de l&apos;accès
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
            Finalisation de la session sécurisée...
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#02040a]" />}>
      <CallbackContent />
    </Suspense>
  );
}
