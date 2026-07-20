"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DURATION = 1.5;
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

// Each column is split top/bottom: the top half slides up, the bottom half
// slides down — the hero opens from both sides at once. Columns still
// stagger center-out: the middle column goes first, outer ones follow.
const PANEL_COUNT = 7;
const BASE_DELAY = 0.3;
const STEP = 0.22;
const CENTER = (PANEL_COUNT - 1) / 2;
const PANELS = Array.from({ length: PANEL_COUNT }, (_, i) => ({
  delay: BASE_DELAY + Math.abs(i - CENTER) * STEP,
}));

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const lastDelay = Math.max(...PANELS.map((p) => p.delay));
    const timer = setTimeout(() => setVisible(false), (lastDelay + DURATION) * 1000 + 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-40 flex overflow-hidden"
        >
          {PANELS.map((panel, i) => (
            <div
              key={i}
              className={`relative h-full flex-1 overflow-hidden ${i < PANELS.length - 1 ? "border-r border-hairline" : ""}`}
            >
              {/* top half — opens upward */}
              <motion.div
                className="absolute inset-x-0 top-0 h-1/2 bg-surface"
                initial={{ y: 0 }}
                animate={{ y: "-100%" }}
                transition={{ duration: DURATION, delay: panel.delay, ease: EASE }}
              />
              {/* bottom half — opens downward, mirrored */}
              <motion.div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-surface"
                initial={{ y: 0 }}
                animate={{ y: "100%" }}
                transition={{ duration: DURATION, delay: panel.delay, ease: EASE }}
              />
            </div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
