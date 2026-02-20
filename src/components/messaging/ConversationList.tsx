"use client";

import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import type { Conversation } from "@/hooks/useMessaging";

interface ConversationListProps {
  conversations: Conversation[];
  isLoading: boolean;
  onSelectConversation: (id: string) => void;
  selectedId: string | null;
}

export const ConversationList = ({
  conversations,
  isLoading,
  onSelectConversation,
  selectedId,
}: ConversationListProps) => {
  const { user } = useAuth();
  if (isLoading) {
    return (
      <div className="p-4 flex flex-col gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 w-full rounded-2xl bg-white/5 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="p-4">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">
          Messages Directs
        </h2>
        <div className="space-y-2">
          {conversations.map((conv) => {
            const otherParticipant = conv.participants.find(
              (p) => p.id !== user?.id,
            );
            const isActive = selectedId === conv.id;

            return (
              <motion.div
                key={conv.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConversation(conv.id)}
                className={`p-3 rounded-2xl cursor-pointer transition-all border ${
                  isActive
                    ? "bg-white/10 border-white/20 shadow-xl"
                    : "bg-white/5 border-transparent hover:border-white/10"
                }`}
              >
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 flex items-center justify-center font-black text-white text-xs border border-white/10 shadow-lg">
                    {otherParticipant?.avatar || otherParticipant?.name[0]}
                  </div>
                  <div className="flex-grow overflow-hidden">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="text-xs font-black text-white uppercase tracking-tight">
                        {otherParticipant?.name}
                      </span>
                      <span className="text-[9px] font-bold text-white/20">
                        {conv.lastMessage.sentAt}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/40 truncate font-medium">
                      {conv.lastMessage.content}
                    </p>
                  </div>
                  {!conv.lastMessage.isRead &&
                    conv.lastMessage.senderId !== user?.id && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-pulse" />
                    )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
