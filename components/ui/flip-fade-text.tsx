"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface FlipFadeTextProps {
  /** Words to cycle through. A single word just renders statically. */
  words: string[];
  className?: string;
  /** Milliseconds each word stays before flipping to the next. */
  interval?: number;
}

/**
 * Cycles through `words`, flipping (rotateX) + fading between them. The
 * widest word is rendered invisibly underneath (stacked via CSS grid) so
 * the flip never reflows surrounding layout as word lengths change.
 */
export function FlipFadeText({ words, className, interval = 2200 }: FlipFadeTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const widest = words.reduce((longest, w) => (w.length > longest.length ? w : longest), "");

  return (
    <span
      className={`relative inline-grid overflow-hidden align-bottom ${className ?? ""}`}
      style={{ perspective: 600 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 inline-block"
          initial={{ opacity: 0, rotateX: -90, y: 8 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          exit={{ opacity: 0, rotateX: 90, y: -8 }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "50% 100%" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      {/* Reserves width/height so the flip never shifts surrounding text. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {widest}
      </span>
    </span>
  );
}
