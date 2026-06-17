"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerChildren?: number;
  gradient?: boolean;
}

export function AnimatedText({
  text,
  className,
  delay = 0,
  staggerChildren = 0.035,
  gradient = false,
}: AnimatedTextProps) {
  const letters = text.split("");

  return (
    <motion.span
      className={cn("inline-flex", className)}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren, delayChildren: delay } },
      }}
    >
      {letters.map((char, i) => (
        <motion.span
          key={i}
          className={cn("inline-block", gradient && "text-gradient")}
          style={char === " " ? { width: "0.3em" } : undefined}
          variants={{
            hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                damping: 20,
                stiffness: 150,
              },
            },
          }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
