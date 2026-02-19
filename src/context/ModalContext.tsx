"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import { CreateScoopModal } from "@/components/CreateScoopModal";

interface ModalContextType {
  openCreateScoop: () => void;
  closeCreateScoop: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isCreateScoopOpen, setIsCreateScoopOpen] = useState(false);

  const openCreateScoop = () => setIsCreateScoopOpen(true);
  const closeCreateScoop = () => setIsCreateScoopOpen(false);

  return (
    <ModalContext.Provider value={{ openCreateScoop, closeCreateScoop }}>
      {children}
      <CreateScoopModal isOpen={isCreateScoopOpen} onClose={closeCreateScoop} />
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
