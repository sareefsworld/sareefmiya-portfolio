import type { Variants, Transition } from "framer-motion";

export const springReveal: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 80,
};

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: springReveal },
};

export const fromLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: springReveal },
};

export const fromRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: springReveal },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: springReveal },
};
