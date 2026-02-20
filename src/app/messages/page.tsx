"use client";

import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ChatWindow } from "@/components/messaging/ChatWindow";
import { ConversationList } from "@/components/messaging/ConversationList";
import { useMessaging } from "@/hooks/useMessaging";

export default function MessagesPage() {
  const { conversations, messages, isLoading, fetchMessages, sendMessage } =
    useMessaging();

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    if (!messages[id]) {
      fetchMessages(id);
    }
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
      />

      <div className="h-[calc(100vh-280px)] min-h-[500px] flex w-full gap-6 mt-8 relative">
        {/* Toggle Sidebar Button (Desktop only) */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 z-50 w-6 h-12 rounded-full glass-card border-white/10 bg-[#0f172a] items-center justify-center text-white/40 hover:text-white transition-all shadow-xl"
          title={isSidebarCollapsed ? "Ouvrir la liste" : "Réduire la liste"}
        >
          <div className={`transition-transform duration-500 ${isSidebarCollapsed ? "rotate-180" : ""}`}>
            <ChevronLeft size={14} />
          </div>
        </button>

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
          <div className="glass-card flex-grow rounded-[3rem] border-white/10 overflow-hidden shadow-2xl bg-white/[0.02]">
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
          } flex-grow glass-card rounded-[3rem] border-white/10 overflow-hidden flex flex-col relative shadow-2xl h-full bg-white/[0.02]`}
        >
          {selectedConversationId && (
            <div className="lg:hidden absolute top-4 left-4 z-[110]">
              <button
                onClick={() => setSelectedConversationId(null)}
                className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform shadow-2xl"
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
            conversation={selectedConversation}
          />
        </div>
      </div>
    </MainLayout>
  );
}
