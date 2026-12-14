"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { animate, motion, useInView } from "framer-motion";

export type ChannelStat = {
  label: string;
  // Number the label counts up to, e.g. 186 with suffix "K+" -> "186K+".
  value: number;
  // Text before the number, e.g. "$" -> "$8.1K".
  prefix?: string;
  suffix?: string;
  // Digits after the decimal point, e.g. 1 for "156.1M".
  decimals?: number;
  // How full the glowing bar gets, 0-100.
  fill: number;
};

const DURATION = 1.6;
const EASE = [0.22, 1, 0.36, 1] as const;

// Phones: hold the bars until the card is properly on screen, then pause briefly
// so the visitor sees them fill rather than arriving after they've finished.
const PHONE_QUERY = "(max-width: 767px)";
const PHONE_DELAY = 0.5;

function subscribeToPhone(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useIsPhone() {
  return useSyncExternalStore(
    subscribeToPhone,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

function StatBar({
  stat,
  index,
  isPhone,
  cardInView,
}: {
  stat: ChannelStat;
  index: number;
  isPhone: boolean;
  cardInView: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const barInView = useInView(ref, { once: true, amount: 0.6 });
  const inView = isPhone ? cardInView : barInView;
  const delay = index * 0.15 + (isPhone ? PHONE_DELAY : 0);
  const prefix = stat.prefix ?? "";
  const suffix = stat.suffix ?? "";
  const decimals = stat.decimals ?? 0;

  // Count the number up in step with the bar filling.
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: DURATION,
      delay,
      ease: EASE,
      onUpdate: (v) => {
        if (numberRef.current) numberRef.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, stat.value, prefix, suffix, decimals, delay]);

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex flex-col md:mb-2.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
        <span className="text-[11px] font-medium leading-[1.4] text-white/80 md:text-[14px] md:leading-[1.7]">{stat.label}</span>
        <span ref={numberRef} className="text-sm font-semibold tabular-nums md:text-base text-white">
          {prefix}{(0).toFixed(decimals)}{suffix}
        </span>
      </div>

      <div aria-hidden className="relative h-1 rounded-full md:h-2 bg-white/10">
        <motion.div
          className="skill-bar-fill relative h-full rounded-full"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${stat.fill}%` } : undefined}
          transition={{ duration: DURATION, delay, ease: EASE }}
        >
          {/* Bright glowing tip at the leading edge. */}
          <span className="skill-bar-tip absolute right-0 top-1/2 h-2.5 w-2.5 rounded-full md:h-4 md:w-4" />
        </motion.div>
      </div>
    </div>
  );
}

export default function StatBars({ stats }: { stats: ChannelStat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isPhone = useIsPhone();
  // Half the card's bars must be above the bottom 15% of the screen.
  const cardInView = useInView(ref, { once: true, amount: 0.5, margin: "0px 0px -15% 0px" });

  return (
    <div ref={ref} className="space-y-2.5 md:space-y-5">
      {stats.map((stat, i) => (
        <StatBar key={stat.label} stat={stat} index={i} isPhone={isPhone} cardInView={cardInView} />
      ))}
    </div>
  );
}
