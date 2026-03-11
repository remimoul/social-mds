"use client";

import { motion } from "framer-motion";
import { ChevronLeft, MoreVertical, Plus, Search, Send } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MainLayout } from "@/components/layouts/MainLayout";
import { ConversationList } from "@/components/messaging/ConversationList";
import { MessageBubble } from "@/components/messaging/MessageBubble";
import { useAuth } from "@/context/AuthContext";
import { useMessaging } from "@/hooks/useMessaging";

export default function MessagesPage() {
  const { user } = useAuth();
  const { conversations, messages, isLoading, fetchMessages, sendMessage } =
    useMessaging();

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [newMessage, setNewMessage] = useState("");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  useEffect(() => {
    if (selectedConversationId) {
      fetchMessages(selectedConversationId);
    }
  }, [selectedConversationId, fetchMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && selectedConversationId) {
      sendMessage(selectedConversationId, newMessage.trim());
      setNewMessage("");
    }
  };

  const activeConversation = conversations.find(
    (c) => c.id === selectedConversationId,
  );

  const chatPartner = activeConversation?.participants.find(
    (p: any) => p.id !== user?.id,
  );
  return (
    <MainLayout maxWidth="max-w-[1400px]">
      <div className="flex h-[calc(100vh-120px)] bg-foreground/[0.02] dark:bg-background/20 rounded-[3rem] border border-foreground/10 overflow-hidden shadow-2xl backdrop-blur-sm mt-4 mx-4">
        {/* Sidebar: Liste des conversations */}
        <motion.aside
          initial={false}
          animate={{ width: isSidebarCollapsed ? "80px" : "380px" }}
          className={`h-full border-r border-foreground/10 bg-background/40 backdrop-blur-md flex flex-col relative z-20 ${
            selectedConversationId
              ? "hidden lg:flex"
              : "flex w-full sm:w-[380px]"
          }`}
        >
          <div className="p-6 border-b border-foreground/5 flex items-center justify-between">
            {!isSidebarCollapsed && (
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-black uppercase tracking-tighter text-foreground"
              >
                Messages
              </motion.h1>
            )}
            <button
              type="button"
              className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center text-muted hover:text-foreground transition-all"
            >
              <Plus size={20} />
            </button>
          </div>

          {!isSidebarCollapsed && (
            <div className="p-4">
              <div className="relative group">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-blue-500 transition-colors"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Chercher..."
                  className="w-full bg-foreground/5 border border-foreground/5 rounded-full py-2.5 pl-11 pr-4 text-xs font-medium text-foreground outline-none focus:border-foreground/10 transition-all"
                />
              </div>
            </div>
          )}

          <div className="flex-grow overflow-y-auto no-scrollbar">
            <ConversationList
              conversations={conversations}
              selectedId={selectedConversationId}
              onSelect={setSelectedConversationId}
              isCollapsed={isSidebarCollapsed}
              isLoading={isLoading}
            />
          </div>
        </motion.aside>

        {/* Main Content: Fenêtre de chat */}
        <main
          className={`flex-grow h-full flex flex-col relative bg-gradient-to-br from-transparent to-foreground/[0.01] ${
            !selectedConversationId ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Toggle liste (desktop) : sur le bord entre liste et chat */}
          <button
            type="button"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-50 w-8 h-14 rounded-full glass-card border border-foreground/10 bg-background/95 items-center justify-center text-muted hover:text-foreground transition-all shadow-lg dark:shadow-xl hover:scale-105 active:scale-95"
            title={isSidebarCollapsed ? "Ouvrir la liste" : "Réduire la liste"}
          >
            <div
              className={`transition-transform duration-300 ${isSidebarCollapsed ? "rotate-180" : ""}`}
            >
              <ChevronLeft size={16} />
            </div>
          </button>

          {selectedConversationId ? (
            <>
              {/* Mobile Back Button */}
              <div className="lg:hidden absolute top-4 left-4 z-[110]">
                <button
                  type="button"
                  onClick={() => setSelectedConversationId(null)}
                  className="w-11 h-11 rounded-xl bg-foreground/10 backdrop-blur-xl border border-foreground/10 flex items-center justify-center text-foreground active:scale-90 transition-transform shadow-2xl"
                >
                  <ChevronLeft size={22} />
                </button>
              </div>

              {/* Chat Header */}
              <header className="px-8 py-5 border-b border-foreground/5 bg-background/20 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-4 ml-12 lg:ml-0">
                  <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-foreground/10 flex items-center justify-center text-xs font-black text-white shadow-lg overflow-hidden relative">
                    {chatPartner?.avatarUrl ? (
                      <Image
                        src={chatPartner.avatarUrl}
                        alt={chatPartner.displayName}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      chatPartner?.displayName[0] || "?"
                    )}
                  </div>
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-tight text-foreground">
                      {chatPartner?.displayName || "Discussion"}
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[9px] font-black text-muted uppercase tracking-widest">
                        En ligne
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  <MoreVertical size={20} />
                </button>
              </header>

              {/* Messages Area */}
              <div className="flex-grow overflow-y-auto px-8 py-10 space-y-6 no-scrollbar bg-grid-white/[0.01]">
                <div className="flex flex-col gap-6">
                  {messages[selectedConversationId]?.map((msg) => (
                    <MessageBubble
                      key={msg.id}
                      content={msg.content}
                      sentAt={msg.sentAt}
                      isMe={msg.senderId === user?.id}
                    />
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Message Input */}
              <footer className="p-6 bg-background/20 backdrop-blur-xl border-t border-foreground/5">
                <form
                  onSubmit={handleSendMessage}
                  className="max-w-4xl mx-auto relative group"
                >
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Écrire un message..."
                    className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl py-4 pl-6 pr-16 text-sm font-medium text-foreground outline-none focus:border-blue-500/30 transition-all shadow-inner"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      newMessage.trim()
                        ? "bg-blue-600 text-white shadow-lg hover:bg-blue-500 scale-100"
                        : "text-muted opacity-50 scale-90"
                    }`}
                  >
                    <Send size={20} />
                  </button>
                </form>
              </footer>
            </>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center p-12 text-center space-y-6">
              <div className="w-24 h-24 rounded-[2.5rem] bg-foreground/5 border border-foreground/10 flex items-center justify-center text-muted animate-pulse">
                <Send size={40} />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-black uppercase tracking-widest text-foreground">
                  Sélectionne un salon
                </h2>
                <p className="text-xs font-medium text-muted max-w-xs mx-auto leading-relaxed">
                  Choisis une conversation dans la liste de gauche pour
                  commencer à discuter avec tes camarades.
                </p>
              </div>
              <button
                type="button"
                className="px-8 py-3 rounded-full bg-foreground text-background text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95"
              >
                Nouvelle discussion
              </button>
            </div>
          )}
        </main>
      </div>
    </MainLayout>
  );
}
