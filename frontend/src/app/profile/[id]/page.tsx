"use client";

import { MessageSquareOff, UserX } from "lucide-react";
import { use, useCallback, useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ScoopCard } from "@/components/ScoopCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import type { Scoop, User } from "@/types";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { id } = use(params);
  const { token } = useAuth();
  const { showToast } = useToast();

  const [user, setUser] = useState<User | null>(null);
  const [userScoops, setUserScoops] = useState<Scoop[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfileData = useCallback(async () => {
    setIsLoading(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_JAVA_BACK_API_URL || "http://localhost:8080";
      const headers = {
        Authorization: token ? `Bearer ${token}` : "",
      };

      // Fetch User Info
      const userRes = await fetch(`${apiUrl}/api/profiles/${id}`, { headers });
      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);

        // Fetch User Scoops
        const scoopsRes = await fetch(
          `${apiUrl}/api/profiles/${userData.id}/posts`,
          { headers },
        );
        if (scoopsRes.ok) {
          const scoopsData = await scoopsRes.json();
          setUserScoops(scoopsData);
        }
      } else {
        setUser(null);
      }
    } catch (_err) {
      showToast("Erreur de connexion au serveur.", "error");
    } finally {
      setIsLoading(false);
    }
  }, [id, token, showToast]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  if (isLoading) {
    return (
      <MainLayout>
        <PageHeader title="Profil" showBackButton />
        <div className="px-6 py-8 space-y-8">
          <div className="h-64 bg-foreground/5 rounded-2xl animate-pulse border border-foreground/10" />
          <div className="space-y-4">
            <ScoopSkeleton />
            <ScoopSkeleton />
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!user) {
    return (
      <MainLayout>
        <PageHeader title="Profil non trouvé" showBackButton />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
          <EmptyState
            icon={UserX}
            title="Oups ! Cet utilisateur n'existe pas."
            description="L'utilisateur que vous recherchez semble avoir disparu des radars de MyDigitalSchool."
          />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout maxWidth="max-w-5xl">
      <PageHeader
        title={user.displayName.split(" ")[0]}
        showBackButton
        showBreadcrumbs={false}
      />

      <div className="pb-32 px-4 lg:px-0">
        <ProfileHeader user={user} />

        <div className="mt-24 px-8">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-muted">
              Scoops récents
            </h2>
            <div className="flex-grow h-px bg-gradient-to-r from-foreground/10 to-transparent" />
          </div>

          <div className="space-y-8">
            {userScoops.length > 0 ? (
              userScoops.map((scoop) => (
                <ScoopCard key={scoop.id} scoop={scoop} />
              ))
            ) : (
              <div className="py-20">
                <EmptyState
                  icon={MessageSquareOff}
                  title="Aucun scoop partagé"
                  description="Cet utilisateur n'a pas encore fait de bruit sur le réseau MDS."
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
