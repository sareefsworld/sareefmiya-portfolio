"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { riseIn } from "@/lib/motion";

const DURATION = 1600;

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

export default function SingleCounter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;

    let frame: number;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION, 1);
      const value = Math.round(target * easeOutQuart(progress));
      if (ref.current) ref.current.textContent = `${value}${suffix}`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target, suffix]);

  return (
    <motion.div
      className="text-center"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
      variants={riseIn}
    >
      <div className="text-h3 text-ink">
        <span ref={ref}>0{suffix}</span>
      </div>
      <p className="text-body-14 mt-2 text-body">{label}</p>
    </motion.div>
  );
}
