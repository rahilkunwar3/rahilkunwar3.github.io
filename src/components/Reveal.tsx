"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
      whileInView={
        reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.7,
        ease: [0.2, 0.8, 0.2, 1],
        delay: delayMs / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}

