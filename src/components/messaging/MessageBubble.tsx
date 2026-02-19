"use client";

import { motion } from "framer-motion";

export const MessageBubble = ({
  content,
  isMe,
  time,
}: {
  content: string;
  isMe: boolean;
  time: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex flex-col mb-4 ${isMe ? "items-end" : "items-start"}`}
    >
      <div
        className={`max-w-[70%] p-4 rounded-3xl text-sm leading-relaxed shadow-xl ${
          isMe
            ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-br-lg border border-white/10"
            : "bg-white/5 text-white/90 rounded-bl-lg border border-white/5 backdrop-blur-md"
        }`}
      >
        {content}
      </div>
      <span className="text-[9px] font-black uppercase tracking-widest text-white/20 mt-2 px-2">
        {time}
      </span>
    </motion.div>
  );
};
