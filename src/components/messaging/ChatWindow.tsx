"use client";

import { MoreHorizontal, Paperclip, Send, Smile, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Conversation, Message } from "@/hooks/useMessaging";
import { MessageBubble } from "./MessageBubble";

interface ChatWindowProps {
  conversationId: string | null;
  messages: Message[];
  onSendMessage: (content: string) => void;
  conversation?: Conversation;
}

export const ChatWindow = ({
  conversationId,
  messages,
  onSendMessage,
  conversation,
}: ChatWindowProps) => {
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  if (!conversationId) {
    return (
      <div className="flex flex-col items-center justify-center h-full opacity-20">
        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <User size={40} />
        </div>
        <p className="text-sm font-black uppercase tracking-widest">
          Sélectionnez une conversation
        </p>
      </div>
    );
  }

  const otherParticipant = conversation?.participants.find((p) => p.id !== "1");

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText("");
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-black text-white text-xs shadow-lg">
            {otherParticipant?.avatar || otherParticipant?.name[0]}
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-tight">
              {otherParticipant?.name}
            </h3>
            <p className="text-[10px] font-bold text-green-500 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              En ligne
            </p>
          </div>
        </div>
        <button
          type="button"
          className="p-2 rounded-full hover:bg-white/5 text-white/20 transition-colors"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-6 space-y-2 no-scrollbar"
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            content={msg.content}
            sentAt={msg.sentAt}
            isMe={msg.senderId === "1"}
          />
        ))}
      </div>

      {/* Input */}
      <div className="p-6 pt-2">
        <div className="glass-card rounded-2xl p-2 border-white/5 flex items-center gap-2 focus-within:border-blue-500/30 transition-all shadow-2xl">
          <button
            type="button"
            className="p-2.5 rounded-xl hover:bg-white/5 text-white/20 transition-colors"
          >
            <Paperclip size={18} />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Écrire un message..."
            className="flex-grow bg-transparent border-none outline-none text-sm text-white placeholder:text-white/20 px-2"
          />
          <button
            type="button"
            className="p-2.5 rounded-xl hover:bg-white/5 text-white/20 transition-colors"
          >
            <Smile size={18} />
          </button>
          <button
            type="button"
            onClick={handleSend}
            className={`p-2.5 rounded-xl transition-all ${
              inputText.trim()
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "bg-white/5 text-white/10"
            }`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
