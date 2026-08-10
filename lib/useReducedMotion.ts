"use client";

import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// Safe default while server-rendering (and before hydration reads the real
// value): treat as reduced motion so nothing pins/animates before we
// actually know the user's preference.
function getServerSnapshot() {
  return true;
}

/**
 * Hydration-safe `prefers-reduced-motion: reduce` read. Shared by Hero
 * (owns the pin/ash ScrollTrigger) and ParticleImage (owns the WebGL
 * render) so they always agree on whether the ash effect runs at all.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
