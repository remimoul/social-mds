"use client";

import { useState } from "react";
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
    <MainLayout>
      <div className="flex h-[calc(100vh-140px)] gap-6">
        {/* Sidebar */}
        <div className="w-80 glass-card rounded-[40px] border-white/5 overflow-hidden flex flex-col">
          <ConversationList
            conversations={conversations}
            isLoading={isLoading}
            onSelectConversation={handleSelectConversation}
            selectedId={selectedConversationId}
          />
        </div>

        {/* Chat Window */}
        <div className="flex-grow glass-card rounded-[40px] border-white/5 overflow-hidden">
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
