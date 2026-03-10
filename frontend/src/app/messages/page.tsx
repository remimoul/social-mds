"use client";

import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ChatWindow } from "@/components/messaging/ChatWindow";
import { ConversationList } from "@/components/messaging/ConversationList";
import { PageHeader } from "@/components/ui/PageHeader";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { useMessaging } from "@/hooks/useMessaging";

export default function MessagesPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: "",
    description: "",
    onConfirm: () => {},
  });

  const {
    conversations,
    messages,
    isLoading,
    fetchMessages,
    sendMessage,
    markAsRead,
    deleteConversation,
    deleteMessage,
  } = useMessaging();

  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    if (!messages[id]) {
      fetchMessages(id);
    }
  };

  const openDeleteConversationConfirm = (id: string) => {
    setConfirmState({
      isOpen: true,
      title: "Supprimer la conversation ?",
      description: "Tous les messages de cet échange seront définitivement effacés.",
      onConfirm: () => {
        if (selectedConversationId === id) setSelectedConversationId(null);
        deleteConversation(id);
      },
    });
  };

  const openDeleteMessageConfirm = (convId: string, msgId: string) => {
    setConfirmState({
      isOpen: true,
      title: "Supprimer le message ?",
      description: "Cette action est irréversible. Le contenu sera effacé.",
      onConfirm: () => deleteMessage(convId, msgId),
    });
  };

  const selectedConversation = conversations.find(
    (c) => c.id === selectedConversationId,
  );

  return (
    <MainLayout maxWidth="max-w-7xl" showRightPanel={false}>
      <PageHeader title="Messagerie" subtitle="Conversations privées" />

      <ConfirmModal
        isOpen={confirmState.isOpen}
        onClose={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmState.onConfirm}
        title={confirmState.title}
        description={confirmState.description}
        confirmText="Supprimer"
        variant="danger"
      />

      <div className="h-[calc(100vh-280px)] min-h-[500px] flex w-full gap-6 mt-8 relative">
        {/* Left Panel: Conversations */}
        <motion.div 
          animate={{ 
            width: isSidebarCollapsed ? 0 : 380,
            opacity: isSidebarCollapsed ? 0 : 1,
            marginRight: isSidebarCollapsed ? -24 : 0
          }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className={`${
            selectedConversationId ? "hidden lg:flex" : "flex"
          } flex-col h-full shrink-0 overflow-hidden`}
        >
          <div className="glass-card flex-grow rounded-[3rem] border border-foreground/10 overflow-hidden shadow-lg dark:shadow-2xl bg-background/50">
            <ConversationList
              conversations={conversations}
              isLoading={isLoading}
              selectedId={selectedConversationId}
              onSelectConversation={handleSelectConversation}
              onDeleteConversation={openDeleteConversationConfirm}
            />
          </div>
        </motion.div>

        {/* Right Panel: Chat Window */}
        <div 
          className={`${
            !selectedConversationId ? "hidden lg:flex" : "flex"
          } flex-grow min-w-0 relative`}
        >
          {/* Toggle liste (desktop) : sur le bord entre liste et chat */}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-50 w-8 h-14 rounded-full glass-card border border-foreground/10 bg-background/95 items-center justify-center text-muted hover:text-foreground transition-all shadow-lg dark:shadow-xl hover:scale-105 active:scale-95"
            title={isSidebarCollapsed ? "Ouvrir la liste" : "Réduire la liste"}
          >
            <div className={`transition-transform duration-300 ${isSidebarCollapsed ? "rotate-180" : ""}`}>
              <ChevronLeft size={18} />
            </div>
          </button>
          <div className="flex-grow h-full glass-card rounded-[3rem] border border-foreground/10 overflow-hidden flex flex-col shadow-lg dark:shadow-2xl bg-background/50">
          {selectedConversationId && (
            <div className="lg:hidden absolute top-4 left-4 z-[110]">
              <button
                onClick={() => setSelectedConversationId(null)}
                className="w-11 h-11 rounded-xl bg-foreground/10 backdrop-blur-xl border border-foreground/10 flex items-center justify-center text-foreground active:scale-90 transition-transform shadow-2xl"
              >
                <ChevronLeft size={22} />
              </button>
            </div>
          )}
          
          <ChatWindow
            conversationId={selectedConversationId}
            messages={
              selectedConversationId
                ? messages[selectedConversationId] || []
                : []
            }
            onSendMessage={(content) =>
              selectedConversationId &&
              sendMessage(selectedConversationId, content)
            }
            onDeleteMessage={openDeleteMessageConfirm}
            conversation={selectedConversation}
          />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
