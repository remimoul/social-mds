"use client";

import {
  Info,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Send,
  Shield,
  Smile,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import type { Conversation } from "@/types";
import { MessageBubble } from "./MessageBubble";

interface ChatWindowProps {
  conversationId: string | null;
  messages: {
    id: string;
    senderId: string;
    content: string;
    sentAt: string;
  }[];
  onSendMessage: (content: string) => void;
  onDeleteMessage: (conversationId: string, messageId: string) => void;
  conversation?: Conversation;
}

export const ChatWindow = ({
  conversationId,
  messages,
  onSendMessage,
  onDeleteMessage,
  conversation,
}: ChatWindowProps) => {
  const { user } = useAuth();
  const [inputText, setInputText] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  if (!conversationId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-10 bg-background/50">
        <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-foreground/10 flex items-center justify-center mb-8 shadow-2xl animate-pulse">
          <MessageSquare size={40} className="text-blue-500" />
        </div>
        <h3 className="text-xl font-black uppercase tracking-[0.3em] text-muted mb-3">
          Tes messages
        </h3>
        <p className="text-xs text-muted font-bold max-w-xs leading-relaxed uppercase tracking-widest">
          Sélectionne une conversation pour commencer à discuter avec la
          communauté MDS.
        </p>
      </div>
    );
  }

  const otherParticipant = conversation?.participants.find(
    (p) => p.id !== user?.id,
  );

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText("");
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background/50">
      {/* Header */}
      <div className="px-8 py-6 border-b border-foreground/10 flex items-center justify-between backdrop-blur-xl bg-background/90 dark:bg-background/70 sticky top-0 z-30">
        <div className="flex items-center gap-4 pl-14 lg:pl-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-black text-white text-xs shadow-xl shrink-0 border border-foreground/20">
            {otherParticipant?.avatarUrl || otherParticipant?.displayName[0]}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-black text-foreground uppercase tracking-[0.1em] truncate">
              {otherParticipant?.displayName}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
              <p className="text-[9px] font-black text-muted uppercase tracking-widest">
                En ligne maintenant
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowOptions(!showOptions)}
            className="w-11 h-11 rounded-xl hover:bg-foreground/5 border border-transparent hover:border-foreground/10 flex items-center justify-center text-muted hover:text-foreground transition-all shadow-lg"
          >
            <MoreHorizontal size={22} />
          </button>

          {showOptions && (
            <div className="absolute right-0 top-full mt-3 w-56 glass-card border border-foreground/10 bg-background/95 backdrop-blur-2xl rounded-[2rem] overflow-hidden z-50 shadow-xl py-3">
              <button
                type="button"
                className="w-full px-6 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted hover:text-foreground hover:bg-foreground/5 flex items-center gap-4 transition-colors"
              >
                <User size={16} className="text-blue-500" /> Voir le profil
              </button>
              <button
                type="button"
                className="w-full px-6 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted hover:text-foreground hover:bg-foreground/5 flex items-center gap-4 transition-colors"
              >
                <Info size={16} className="text-purple-500" /> Informations
              </button>
              <div className="h-px bg-foreground/5 my-2 mx-4" />
              <button
                type="button"
                className="w-full px-6 py-3 text-left text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 flex items-center gap-4 transition-colors"
              >
                <Shield size={16} /> Bloquer l&apos;utilisateur
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-6 sm:p-10 space-y-8 no-scrollbar"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 rounded-[2rem] bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-2xl">
              <Send
                size={32}
                className="text-blue-400 -rotate-12 translate-x-1"
              />
            </div>
            <h4 className="text-sm font-black uppercase tracking-widest text-foreground mb-2">
              Dit bonjour à {otherParticipant?.displayName} !
            </h4>
            <p className="text-[10px] text-muted font-bold uppercase tracking-[0.2em] max-w-[200px] leading-relaxed">
              C'est le début d'une nouvelle connexion sur le réseau Scoop.
            </p>
            <div className="w-px h-16 bg-gradient-to-b from-blue-500/20 to-transparent mt-8" />
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="group relative">
              <MessageBubble
                content={msg.content}
                sentAt={msg.sentAt}
                isMe={msg.senderId === user?.id}
              />
              <button
                type="button"
                onClick={() =>
                  conversationId && onDeleteMessage(conversationId, msg.id)
                }
                className={`absolute ${msg.senderId === user?.id ? "-left-10" : "-right-10"} top-1/2 -translate-y-1/2 opacity-60 group-hover:opacity-100 p-3 text-muted hover:text-red-500 transition-all active:scale-90`}
                title="Supprimer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div className="p-6 sm:p-8 pt-2">
        <div className="glass-card rounded-[2.5rem] p-2.5 border border-foreground/10 flex items-center gap-3 focus-within:border-blue-500/40 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all shadow-lg dark:shadow-2xl bg-background/50">
          <button
            type="button"
            className="w-12 h-12 rounded-2xl hover:bg-foreground/5 text-muted hover:text-blue-500 transition-all flex items-center justify-center"
          >
            <Paperclip size={22} />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Écris ton scoop en privé..."
            className="flex-grow bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted px-2 font-medium"
          />
          <button
            type="button"
            className="w-12 h-12 rounded-2xl hover:bg-foreground/5 text-muted hover:text-yellow-500 transition-all flex items-center justify-center"
          >
            <Smile size={22} />
          </button>
          <button
            type="button"
            onClick={handleSend}
            className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center transition-all duration-500 ${
              inputText.trim()
                ? "bg-blue-600 text-white shadow-[0_10px_30px_rgba(37,99,235,0.4)] scale-100 rotate-0"
                : "bg-foreground/5 text-muted scale-90 -rotate-12"
            }`}
          >
            <Send size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};
