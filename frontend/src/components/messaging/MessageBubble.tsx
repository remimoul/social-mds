"use client";

import { motion } from "framer-motion";

interface MessageBubbleProps {
  content: string;
  sentAt: string;
  isMe: boolean;
}

export const MessageBubble = ({
  content,
  sentAt,
  isMe,
}: MessageBubbleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex flex-col ${isMe ? "items-end" : "items-start"} mb-4`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
          isMe
            ? "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-tr-none"
            : "bg-foreground/5 border border-foreground/10 text-foreground rounded-tl-none"
        }`}
      >
        <p className="leading-relaxed">{content}</p>
      </div>
      <span className="text-[10px] font-bold text-muted mt-1 uppercase tracking-tighter">
        {sentAt}
      </span>
    </motion.div>
  );
};
