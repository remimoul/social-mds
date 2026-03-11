"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
}

export const Tooltip = ({
  content,
  children,
  position = "top",
  className,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionStyles = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
    left: "right-full top-1/2 -translate-y-1/2 mr-3",
    right: "left-full top-1/2 -translate-y-1/2 ml-3",
  };

  return (
    <button
      type="button"
      className="relative flex items-center bg-transparent border-none p-0 m-0 outline-none text-left cursor-default"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
      aria-label={content}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            role="tooltip"
            initial={{
              opacity: 0,
              scale: 0.95,
              y: position === "top" ? 10 : position === "bottom" ? -10 : 0,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "absolute z-[400] px-3 py-2 rounded-xl bg-white text-black text-[9px] font-black uppercase tracking-widest whitespace-nowrap shadow-2xl pointer-events-none",
              positionStyles[position],
              className,
            )}
          >
            {content}
            {/* Arrow */}
            <div
              className={cn(
                "absolute border-4 border-transparent",
                position === "top" &&
                  "top-full left-1/2 -translate-x-1/2 border-t-white",
                position === "bottom" &&
                  "bottom-full left-1/2 -translate-x-1/2 border-b-white",
                position === "left" &&
                  "left-full top-1/2 -translate-y-1/2 border-l-white",
                position === "right" &&
                  "right-full top-1/2 -translate-y-1/2 border-r-white",
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
};
