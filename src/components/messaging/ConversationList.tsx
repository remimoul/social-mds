"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import type { Conversation } from "@/hooks/useMessaging";
import { formatUserName } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

interface ConversationListProps {
  conversations: Conversation[];
  isLoading: boolean;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  selectedId: string | null;
}

export const ConversationList = ({
  conversations,
  isLoading,
  onSelectConversation,
  onDeleteConversation,
  selectedId,
}: ConversationListProps) => {
  const [isListExpanded, setIsListExpanded] = useState(true);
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
    <div className="flex flex-col gap-2 h-full overflow-y-auto no-scrollbar">
      <div className="p-4 sm:p-6">
        <button 
          onClick={() => setIsListExpanded(!isListExpanded)}
          className="flex items-center group mb-4"
        >
          <h2 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-white/60 transition-colors">
            Messages Directs ({conversations.length})
          </h2>
        </button>

        <AnimatePresence>
          {isListExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2 overflow-hidden"
            >
              {conversations.length === 0 ? (
                <div className="py-12 text-center px-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/5 shadow-xl">
                    <Trash2 size={24} className="text-white/10" />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">
                    Boîte vide
                  </p>
                  <p className="text-[9px] text-white/20 font-bold uppercase leading-relaxed">
                    Aucune discussion pour le moment.
                  </p>
                </div>
              ) : (
                conversations.map((conv) => {
                  const otherParticipant = conv.participants.find(
                    (p) => p.id !== user?.id,
                  );
                  const isActive = selectedId === conv.id;

                  return (
                    <motion.div
                      key={conv.id}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectConversation(conv.id)}
                      className={`p-4 rounded-[2rem] cursor-pointer transition-all border group relative mb-2 ${
                        isActive
                          ? "bg-blue-600/10 border-blue-500/20 shadow-[0_0_30px_rgba(37,99,235,0.1)]"
                          : "bg-white/[0.03] border-white/5 hover:border-white/10 hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="flex gap-4 items-center">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-xs border transition-all duration-500 shadow-lg shrink-0 ${
                          isActive ? "bg-blue-600 border-blue-400 scale-110" : "bg-gradient-to-tr from-slate-700 to-slate-800 border-white/10"
                        }`}>
                          {otherParticipant?.avatar || otherParticipant?.name[0]}
                        </div>
                        <div className="flex-grow overflow-hidden pr-6">
                          <div className="flex justify-between items-center mb-1">
                            <span className={`text-xs font-black uppercase tracking-tight truncate mr-2 ${isActive ? "text-blue-400" : "text-white"}`}>
                              {formatUserName(otherParticipant?.name)}
                            </span>
                            <span className="text-[9px] font-bold text-white/20 shrink-0">
                              {conv.lastMessage.sentAt}
                            </span>
                          </div>
                          <p className={`text-[10px] truncate font-medium ${isActive ? "text-white/60" : "text-white/30"}`}>
                            {conv.lastMessage.content}
                          </p>
                        </div>
                        
                                              <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                                <button
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    onDeleteConversation(conv.id);
                                                  }}
                                                  className="p-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                                  title="Supprimer"
                                                >
                                                  <Trash2 size={12} />
                                                </button>
                                              </div>
                        {!conv.lastMessage.isRead &&
                          conv.lastMessage.senderId !== user?.id && (
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-pulse shrink-0 ml-1 group-hover:hidden" />
                          )}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
