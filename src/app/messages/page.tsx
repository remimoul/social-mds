"use client";

import { LeftSidebar } from "@/components/LeftSidebar";
import { ChatWindow } from "@/components/messaging/ChatWindow";
import { ConversationList } from "@/components/messaging/ConversationList";
import { MOCK_CONVERSATIONS } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function MessagesContent() {
  const [isExpanded, setIsExpanded] = useState(false);
  const searchParams = useSearchParams();
  const userIdParam = searchParams.get("userId");

  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (userIdParam) {
      const conv = MOCK_CONVERSATIONS.find((c) => c.userId === userIdParam);
      if (conv) {
        setSelectedConversationId(conv.id);
      }
    } else if (!selectedConversationId) {
      setSelectedConversationId("1");
    }
  }, [userIdParam, selectedConversationId]);

  return (
    <div className="h-screen bg-[#020617] text-white flex overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <LeftSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      {/* Main content area shifted to the right of the sidebar */}
      <motion.div
        initial={false}
        animate={{ marginLeft: isExpanded ? 240 : 80 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, bounce: 0 }}
        className="flex-grow flex h-full"
      >
        <div className="flex-grow flex max-w-[1400px] mx-auto w-full bg-[#020617]/50 backdrop-blur-3xl overflow-hidden border-x border-white/5">
          <ConversationList
            selectedId={selectedConversationId || ""}
            onSelect={setSelectedConversationId}
          />
          <ChatWindow conversationId={selectedConversationId} />
        </div>
      </motion.div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="h-screen bg-[#020617] flex items-center justify-center text-white/20 uppercase tracking-[0.5em] text-[10px]">Chargement...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
