"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import type { LocalConversation } from "@/hooks/useMessaging";
import { formatUserName } from "@/lib/utils";

interface ConversationListProps {
  conversations: LocalConversation[];
  isLoading: boolean;
  onSelect: (id: string) => void;
  selectedId: string | null;
  isCollapsed?: boolean;
}

export const ConversationList = ({
  conversations,
  isLoading,
  onSelect,
  selectedId,
  isCollapsed = false,
}: ConversationListProps) => {
  const [isListExpanded, setIsListExpanded] = useState(true);
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="p-4 flex flex-col gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 w-full rounded-2xl bg-foreground/5 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 h-full overflow-y-auto no-scrollbar">
      <div className="p-4 sm:p-6">
        <button
          type="button"
          onClick={() => setIsListExpanded(!isListExpanded)}
          className="flex items-center group mb-4"
        >
          {!isCollapsed && (
            <h2 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-muted group-hover:text-foreground transition-colors text-left">
              Messages Directs ({conversations.length})
            </h2>
          )}
        </button>

        <AnimatePresence>
          {isListExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2 overflow-hidden"
            >
              {conversations.length === 0
                ? !isCollapsed && (
                    <div className="py-12 text-center px-6">
                      <div className="w-16 h-16 rounded-2xl bg-foreground/5 flex items-center justify-center mx-auto mb-4 border border-foreground/10 shadow-lg dark:shadow-xl">
                        <Trash2 size={24} className="text-muted" />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-1">
                        Boîte vide
                      </p>
                      <p className="text-[9px] text-muted font-bold uppercase leading-relaxed">
                        Aucune discussion pour le moment.
                      </p>
                    </div>
                  )
                : conversations.map((conv) => {
                    const otherParticipant = conv.participants.find(
                      (p) => p.id !== user?.id,
                    );
                    const isActive = selectedId === conv.id;

                    return (
                      <motion.div
                        key={conv.id}
                        whileHover={{ x: isCollapsed ? 0 : 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(conv.id)}
                        className={`p-4 rounded-[2rem] cursor-pointer transition-all border group relative mb-2 ${
                          isActive
                            ? "bg-blue-600/10 border-blue-500/20 shadow-[0_0_30px_rgba(37,99,235,0.1)]"
                            : "bg-foreground/[0.03] border-foreground/10 hover:border-foreground/20 hover:bg-foreground/[0.06]"
                        } ${isCollapsed ? "px-2 flex justify-center" : ""}`}
                      >
                        <div
                          className={`flex items-center ${isCollapsed ? "justify-center" : "gap-4"}`}
                        >
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-xs border transition-all duration-500 shadow-lg shrink-0 overflow-hidden relative ${
                              isActive
                                ? "bg-blue-600 border-blue-400 scale-110"
                                : "bg-gradient-to-tr from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 border-foreground/10"
                            }`}
                          >
                            {otherParticipant?.avatarUrl ? (
                              <Image
                                src={otherParticipant.avatarUrl}
                                alt=""
                                fill
                                className="object-cover"
                              />
                            ) : (
                              otherParticipant?.displayName[0]
                            )}
                          </div>

                          {!isCollapsed && (
                            <div className="flex-grow overflow-hidden pr-6">
                              <div className="flex justify-between items-center mb-1">
                                <span
                                  className={`text-xs font-black uppercase tracking-tight truncate mr-2 ${isActive ? "text-blue-600" : "text-foreground"}`}
                                >
                                  {formatUserName(
                                    otherParticipant?.displayName || "Inconnu",
                                  )}
                                </span>
                                {conv.lastMessage && (
                                  <span className="text-[9px] font-bold text-muted shrink-0">
                                    {conv.lastMessage.sentAt}
                                  </span>
                                )}
                              </div>
                              {conv.lastMessage && (
                                <p
                                  className={`text-[10px] truncate font-medium ${isActive ? "text-foreground/80" : "text-muted"}`}
                                >
                                  {conv.lastMessage.content}
                                </p>
                              )}
                            </div>
                          )}

                          {!isCollapsed &&
                            conv.lastMessage &&
                            !conv.lastMessage.isRead &&
                            conv.lastMessage.senderId !== user?.id && (
                              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-pulse shrink-0 ml-1 group-hover:hidden" />
                            )}
                        </div>
                      </motion.div>
                    );
                  })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
