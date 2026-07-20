"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Preloader from "@/components/Preloader";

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
            style={{ y: textY, fontSize: "clamp(120px, 28vw, 380px)" }}
            className="text-display relative z-0 select-none bg-[linear-gradient(180deg,rgb(60,60,60)_0%,transparent_100%)] bg-clip-text leading-[0.9] text-transparent"
          >
            Sareef
          </motion.h1>

          <div className="absolute inset-x-0 bottom-0 z-20 flex h-full items-end justify-center overflow-hidden">
            <Image
              src="/images/hero-photo.png"
              alt="Sareef Miya"
              height={900}
              width={1878}
              priority
              className="h-full w-auto max-w-none object-contain"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
