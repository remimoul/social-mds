"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import { ChatWindow } from "@/components/messaging/ChatWindow";
import { ConversationList } from "@/components/messaging/ConversationList";

import { useMessaging } from "@/hooks/useMessaging";

export default function MessagesPage() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const { conversations, messages, sendMessage, isLoading, fetchMessages } =
    useMessaging();

  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    fetchMessages(id);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden flex">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      <main
        className={`flex-grow transition-all duration-500 flex h-screen ${isExpanded ? "pl-[280px]" : "pl-32"}`}
      >
        <div className="flex-grow max-w-7xl mx-auto flex w-full h-full py-8 pr-8 gap-6">
          {/* Left Panel: Conversations */}
          <div className="w-[350px] flex flex-col gap-6 h-full">
            {/* Search & Actions */}
            <div className="flex gap-3">
              <div className="relative flex-grow group">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="glass-input w-full rounded-2xl py-3 pl-11 pr-4 text-xs text-white placeholder:text-white/20 outline-none"
                />
              </div>
              <button
                type="button"
                className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform active:scale-95 shrink-0"
              >
                <Plus size={20} />
              </button>
            </div>

            {/* List */}
            <div className="glass-card flex-grow rounded-[32px] border-white/5 overflow-hidden">
              <ConversationList
                conversations={conversations}
                isLoading={isLoading}
                selectedId={selectedConversationId}
                onSelectConversation={handleSelectConversation}
              />
            </div>
          </div>

          {/* Right Panel: Chat Window */}
          <div className="flex-grow glass-card rounded-[40px] border-white/5 overflow-hidden flex flex-col relative shadow-2xl">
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
              conversation={conversations.find(
                (c) => c.id === selectedConversationId,
              )}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
