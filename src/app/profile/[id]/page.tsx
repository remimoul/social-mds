"use client";

import { use, useEffect, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ScoopCard } from "@/components/ScoopCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoopSkeleton } from "@/components/ui/Skeleton";
import { MOCK_USERS, INITIAL_SCOOPS } from "@/lib/mockData";
import type { User, Scoop } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { EmptyState } from "@/components/ui/EmptyState";
import { UserX, MessageSquareOff } from "lucide-react";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { id } = use(params);
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [userScoops, setUserScoops] = useState<Scoop[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user and scoops
    const fetchProfile = () => {
      setIsLoading(true);
      
      // If we are looking at our own profile, use the context user
      if (currentUser && (currentUser.id === id || currentUser.handle === id)) {
        setUser(currentUser);
        const scoops = INITIAL_SCOOPS.filter((s) => s.user.handle === currentUser.handle);
        setUserScoops(scoops);
        setIsLoading(false);
        return;
      }

      const foundUser = MOCK_USERS.find((u) => u.id === id || u.handle === id);
      
      if (foundUser) {
        setUser(foundUser);
        const scoops = INITIAL_SCOOPS.filter((s) => s.user.handle === foundUser.handle);
        setUserScoops(scoops);
      }
      
      setIsLoading(false);
    };

    fetchProfile();
  }, [id, currentUser]);

  if (isLoading) {
    return (
      <MainLayout>
        <PageHeader title="Profil" showBackButton />
        <div className="px-6 py-8 space-y-8">
          <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-xl animate-pulse" />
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
    <MainLayout>
      <PageHeader title={user.name} showBackButton />
      
      <div className="pb-20">
        <ProfileHeader user={user} />
        
        <div className="mt-12 px-6">
          <h2 className="text-xl font-bold text-white mb-6">
            Scoops récents
          </h2>
          
          <div className="space-y-6">
            {userScoops.length > 0 ? (
              userScoops.map((scoop) => (
                <ScoopCard key={scoop.id} scoop={scoop} />
              ))
            ) : (
              <EmptyState 
                icon={MessageSquareOff}
                title="Aucun scoop pour le moment"
                description="Cet utilisateur n'a pas encore partagé de scoop avec la communauté."
              />
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
