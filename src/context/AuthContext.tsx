"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import type { User, UserRole } from "@/types";

interface AuthContextType {
  user: User | null;
  isMdsWifi: boolean;
  setUser: (user: User | null) => void;
  setWifiStatus: (status: boolean) => void;
  canPublish: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default mock user (Student, not on WiFi by default to show restriction)
const MOCK_STUDENT: User = {
  id: "u1",
  name: "Rémi Moul",
  handle: "remi_moul",
  avatar: "R",
  role: "B3 Digital",
  type: "STUDENT",
  email: "remi.m@mds.fr",
  campus: "Paris",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(MOCK_STUDENT);
  const [isMdsWifi, setWifiStatus] = useState(false);

  // Business logic:
  // VIP and ADMIN can publish anywhere.
  // STUDENTS can only publish on MDS WiFi.
  const canPublish =
    user?.type === "VIP" || user?.type === "ADMIN" || isMdsWifi;

  return (
    <AuthContext.Provider
      value={{ user, isMdsWifi, setUser, setWifiStatus, canPublish }}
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
