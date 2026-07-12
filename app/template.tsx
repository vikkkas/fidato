"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Page-enter transition on every navigation — the App Router remounts
 * template.tsx per route, giving each page the design's fade-up entrance.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
