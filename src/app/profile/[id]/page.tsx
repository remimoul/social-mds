"use client";

import { useEffect, useState, use } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ScoopCard } from "@/components/ScoopCard";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Sparkles } from "lucide-react";

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user: currentUser, token } = useAuth();
  const [profileUser, setProfileUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/profiles/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.ok) {
          const data = await response.json();
          setProfileUser(data);
          
          // Fetch posts (we can optimize this by having the backend return posts in the profile response)
          const postsRes = await fetch(`http://localhost:8080/api/profiles/${id}/posts`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (postsRes.ok) {
            const postsData = await postsRes.json();
            setPosts(postsData);
          }
        }
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [id, token]);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <Loader2 size={48} className="text-blue-500 animate-spin opacity-20" />
          <p className="text-xs font-black uppercase tracking-widest text-white/20">Chargement du profil...</p>
        </div>
      </MainLayout>
    );
  }

  if (!profileUser) {
    return (
      <MainLayout>
        <div className="text-center py-24">
          <h2 className="text-2xl font-black uppercase tracking-tight">Utilisateur introuvable</h2>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-12 pb-24">
        {/* Header Section */}
        <section className="glass-card rounded-[60px] border-white/5 overflow-hidden shadow-2xl">
          <ProfileHeader user={profileUser} isOwner={currentUser?.id === profileUser.id} />
        </section>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between px-6">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <Sparkles size={24} className="text-blue-500" />
              Ses derniers scoops
            </h2>
            <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black text-white/40 uppercase tracking-widest">
              {posts.length} Publications
            </span>
          </div>

          <div className="space-y-6">
            {posts.length > 0 ? (
              posts.map((post) => (
                <ScoopCard key={post.id} post={post} />
              ))
            ) : (
              <div className="glass-card rounded-[40px] border-white/5 p-16 text-center">
                <p className="text-sm font-black uppercase tracking-widest text-white/10 italic">
                  Aucun scoop pour le moment.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
