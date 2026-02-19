"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Image as ImageIcon, MoreVertical, Send, Smile } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageBubble } from "./MessageBubble";
import { MOCK_USERS, MOCK_CONVERSATIONS } from "@/lib/mock-data";

type Message = {
  id: string;
  content: string;
  isMe: boolean;
  time: string;
};

const INITIAL_MESSAGES: Record<string, Message[]> = {
  "1": [
    { id: "1", content: "Salut ! Tu as avancé sur le projet de design ?", isMe: false, time: "10:25" },
    { id: "2", content: "Salut ! Oui, j'ai fini les maquettes du dashboard ce matin. Je te les envoie tout de suite.", isMe: true, time: "10:28" },
    { id: "3", content: "Top ! Hâte de voir ça. On pourra en discuter après le cours de cet aprèm ?", isMe: false, time: "10:30" },
  ],
  "2": [
    { id: "1", content: "Sophie, tu as réussi à faire tourner Docker sur ton Mac ?", isMe: true, time: "Hier" },
    { id: "2", content: "Oui, enfin ! C'était un problème de mémoire vive dans les réglages.", isMe: false, time: "Hier" },
  ],
};

export const ChatWindow = ({
  conversationId,
}: {
  conversationId: string | null;
}) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const conversation = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
  const user = conversation ? MOCK_USERS[conversation.userId as keyof typeof MOCK_USERS] : null;

  // Initialiser les messages quand la conversation change
  useEffect(() => {
    if (conversationId) {
      setMessages(INITIAL_MESSAGES[conversationId] || []);
    }
  }, [conversationId]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: message.trim(),
      isMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!conversationId || !user) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-12">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-white/5 rounded-[2.5rem] flex items-center justify-center mb-6 border border-white/5 shadow-2xl"
        >
          <Send className="text-white/20" size={32} />
        </motion.div>
        <h3 className="text-xl font-black uppercase tracking-[0.3em] mb-2">Tes Messages</h3>
        <p className="text-white/30 text-sm max-w-xs">Sélectionne une conversation pour commencer à discuter avec tes collègues de MDS.</p>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col bg-white/[0.005] relative overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between backdrop-blur-xl sticky top-0 z-10 bg-[#020617]/50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-black text-white text-xs border border-white/10 shadow-lg">
            {user.avatar}
          </div>
          <div>
            <h3 className="font-black text-white text-sm uppercase tracking-tighter">
              {user.name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white/20">
                En ligne
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="text-white/20 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} {...msg} />
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-6 bg-gradient-to-t from-[#020617] to-transparent">
        <div className="glass-card rounded-[2rem] p-3 flex items-center gap-3 border-white/5 shadow-2xl focus-within:border-blue-500/30 transition-all">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center text-white/20 hover:text-blue-500 transition-colors"
          >
            <ImageIcon size={20} />
          </button>
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center text-white/20 hover:text-yellow-500 transition-colors"
          >
            <Smile size={20} />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={`Écrire à ${user.name}...`}
            className="flex-grow bg-transparent text-sm text-white placeholder:text-white/10 outline-none py-2"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!message.trim()}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              message.trim()
                ? "bg-blue-600 text-white shadow-xl hover:scale-105 active:scale-95"
                : "bg-white/5 text-white/10 cursor-not-allowed"
            }`}
          >
            <Send
              size={18}
              className={message.trim() ? "translate-x-0.5" : ""}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
