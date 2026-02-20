"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import { CreateScoopModal } from "@/components/CreateScoopModal";
import { EditProfileModal } from "@/components/profile/EditProfileModal";

interface ModalContextType {
  openCreateScoop: () => void;
  closeCreateScoop: () => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  openEditProfile: () => void;
  closeEditProfile: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isCreateScoopOpen, setIsCreateScoopOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const openCreateScoop = () => setIsCreateScoopOpen(true);
  const closeCreateScoop = () => setIsCreateScoopOpen(false);
  
  const openEditProfile = () => setIsEditProfileOpen(true);
  const closeEditProfile = () => setIsEditProfileOpen(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <ModalContext.Provider
      value={{
        openCreateScoop,
        closeCreateScoop,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        toggleMobileMenu,
        openEditProfile,
        closeEditProfile,
      }}
    >
      {children}
      <CreateScoopModal isOpen={isCreateScoopOpen} onClose={closeCreateScoop} />
      <EditProfileModal isOpen={isEditProfileOpen} onClose={closeEditProfile} />
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
