"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import Preloader from "@/components/Preloader";

const STATS = [
  { target: 3, label: "Years of Experience" },
  { target: 37, label: "Projects Done" },
  { target: 100, label: "Video Edits" },
];

function StatNumber({ target, delay }: { target: number; delay: number }) {
  const [display, setDisplay] = useState(0);
  const count = useMotionValue(0);

  useEffect(() => {
    const controls = animate(count, target, {
      duration: 1.6,
      delay,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [count, target, delay]);

  return <>{display}+</>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const [textTravel, setTextTravel] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Slower parallax layer for the wordmark/photo group (~60%),
  // matching the "hero background parallax" motion spec.
  const groupY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // The wordmark sinks further than the photo, ending flush with the
  // bottom of the image container by the time the hero scrolls away.
  // Measured live (not a fixed px value) so it lands correctly at every
  // breakpoint, since both the container and the text size fluidly.
  const textY = useTransform(scrollYProgress, [0, 1], [0, textTravel]);

  useEffect(() => {
    function measure() {
      if (!groupRef.current || !textRef.current) return;
      setTextTravel(groupRef.current.offsetHeight - textRef.current.offsetHeight);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex flex-col overflow-hidden bg-surface px-[30px] pt-[112px] text-ink md:pt-[84px] lg:landscape:h-screen lg:landscape:min-h-[640px] lg:landscape:pb-[24px]"
    >
      <Preloader />

      <div
        className="absolute bottom-6 left-[30px] z-30"
        style={{ maxWidth: "clamp(130px, 34vw, 300px)" }}
      >
        <p
          className="font-script text-ink"
          style={{ lineHeight: 1.05, fontSize: "clamp(15px, 4vw, 48px)" }}
        >
          Hello, I am
        </p>
        <p
          className="font-heading tracking-wide text-ink"
          style={{ lineHeight: 1, fontSize: "clamp(21px, 6.2vw, 76px)" }}
        >
          Sareef Miya
        </p>
        <p
          className="mt-1 text-body"
          style={{ lineHeight: 1.25, fontSize: "clamp(9px, 2.1vw, 16px)" }}
        >
          I craft stylish, user-focused websites and edit content that makes
          them stand out. Driven by clean design, smooth motion, and the
          details most people overlook.
        </p>
      </div>

      <motion.div
        style={{ y: groupY }}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col lg:landscape:flex-1"
      >
        <div
          ref={groupRef}
          className="relative mt-0 flex items-start justify-center"
          style={{ height: "clamp(320px, 62vw, 720px)" }}
        >
          <motion.h1
            ref={textRef}
            style={{
              y: textY,
              fontSize: "clamp(206px, 59.5vw, 865px)",
              letterSpacing: "0.005em",
              marginTop: "-10vw",
            }}
            className="text-display font-heading relative z-0 select-none bg-[linear-gradient(180deg,#ff0000_0%,transparent_100%)] bg-clip-text leading-[0.9] text-transparent"
          >
            PORTFOLIO
          </motion.h1>

          <div className="absolute inset-x-0 bottom-0 z-20 flex h-full items-end justify-center overflow-hidden">
            <Image
              src="/images/HeroImage.png"
              alt="Sareef Miya"
              height={1056}
              width={1878}
              priority
              className="h-full w-auto max-w-none object-contain"
            />
          </div>

        </div>
      </motion.div>

      <div
        className="absolute right-1/3 top-1/2 z-30 translate-x-1/2 -translate-y-1/2"
        style={{ marginTop: "clamp(30px, 11.6vw, 140px)" }}
      >
        <motion.div
          className="relative"
          style={{ width: "clamp(56px, 12vw, 128px)", height: "clamp(56px, 12vw, 128px)" }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/images/holo.png"
            alt=""
            width={160}
            height={160}
            className="h-full w-full opacity-90"
          />
          <svg
            className="pointer-events-none absolute inset-0 overflow-visible"
            viewBox="0 0 128 128"
            aria-hidden="true"
          >
            <line
              x1="100"
              y1="0"
              x2="85"
              y2="26"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <line
              x1="160"
              y1="0"
              x2="100"
              y2="0"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle cx="85" cy="26" r="3" fill="#ffffff" />
          </svg>
          <p
            className="absolute whitespace-normal font-sans leading-snug text-ink"
            style={{
              left: "125%",
              top: "0%",
              width: "133%",
              fontSize: "clamp(7px, 1.7vw, 14px)",
              transform: "translateY(-50%)",
            }}
          >
            Turning ideas into
            <br />
            digital experiences.
          </p>
        </motion.div>
      </div>

      <div
        className="absolute bottom-6 right-[30px] z-30 grid w-fit grid-cols-[auto_auto] items-baseline divide-white/5 overflow-hidden border border-white/10 bg-black/60 backdrop-blur-lg"
        style={{
          columnGap: "clamp(6px, 1.4vw, 16px)",
          rowGap: "clamp(6px, 2vw, 32px)",
          padding: "clamp(8px, 2.6vw, 40px) clamp(8px, 2.6vw, 28px)",
          borderRadius: "clamp(10px, 2.5vw, 16px)",
        }}
      >
        {STATS.map((stat, i) => (
          <Fragment key={stat.label}>
            <p
              className="font-sans text-left font-semibold leading-none text-[#ff0000]"
              style={{ fontSize: "clamp(12px, 2.4vw, 28px)" }}
            >
              <StatNumber target={stat.target} delay={2.4 + i * 0.15} />
            </p>
            <p
              className="leading-tight text-body"
              style={{ fontSize: "clamp(7px, 1.7vw, 14px)" }}
            >
              {stat.label}
            </p>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
