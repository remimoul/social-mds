"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isMdsWifi: boolean;
  canPublish: boolean;
  setUser: (user: User | null) => void;
  setWifiStatus: (status: boolean) => void;
  login: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  verifyToken: (token: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default mock user for development if no token
const MOCK_STUDENT: User = {
  id: "u1",
  name: "Rémi Moul",
  handle: "remi_moul",
  avatar: "R",
  role: "B3 Digital",
  type: "STUDENT",
  email: "remi.m@mds.fr",
  campus: "Paris",
  bio: "Étudiant à MyDigitalSchool Paris. J'adore le café et le code !",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isMdsWifi, setWifiStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem("auth_token");
    const storedUser = localStorage.getItem("auth_user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    } else if (process.env.NODE_ENV === "development") {
      // Keep mock user in dev if not logged in
      setUser(MOCK_STUDENT);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string) => {
    try {
      const apiUrl = process.env.JAVA_BACK_API_URL || "http://localhost:8080";
      const response = await fetch(`${apiUrl}/api/auth/magic-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.error };
      }
    } catch (err) {
      return { success: false, error: "Erreur de connexion au serveur." };
    }
  };

  const verifyToken = async (token: string) => {
    try {
      const apiUrl = process.env.JAVA_BACK_API_URL || "http://localhost:8080";
      const response = await fetch(`${apiUrl}/api/auth/verify?token=${token}`);
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("auth_token", data.token);
        localStorage.setItem("auth_user", JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setToken(null);
    setUser(null);
    router.push("/");
  };

  const canPublish = user?.type === "VIP" || user?.type === "ADMIN" || isMdsWifi;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isMdsWifi,
        canPublish,
        setUser,
        setWifiStatus,
        login,
        verifyToken,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
