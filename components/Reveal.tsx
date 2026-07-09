"use client";

import { motion, type Variants } from "framer-motion";
import { riseIn } from "@/lib/motion";
import type { ReactNode } from "react";

export default function Reveal({
  children,
  variants = riseIn,
  className,
  delay = 0,
}: {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}) {
  const show = variants.show;
  const mergedVariants: Variants = {
    hidden: variants.hidden,
    show:
      typeof show === "object" && show !== null
        ? { ...show, transition: { ...("transition" in show ? show.transition : {}), delay } }
        : show,
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
      variants={mergedVariants}
    >
      {children}
    </motion.div>
  );
}
