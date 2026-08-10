"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import Reveal from "@/components/Reveal";
import { FlipFadeText } from "@/components/ui/flip-fade-text";
import { fromLeft } from "@/lib/motion";

export default function Showreel() {
  const ref = useRef<HTMLAnchorElement>(null);
  // Only start fetching the (24MB) video once this section is nearly on
  // screen, instead of eagerly downloading it the moment the page loads —
  // that eager fetch was hogging bandwidth and slowing everything after it.
  const isInView = useInView(ref, { once: true, margin: "200px" });

  return (
    <section className="bg-page py-12 md:py-20">
      <Reveal variants={fromLeft} className="container-1200 text-h3 mb-8">
        <FlipFadeText words={["My Edit", "My Work", "My Reel"]} />
      </Reveal>
      <Reveal className="container-1200">
        <a
          ref={ref}
          href="/videos/showreel.mp4"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="group relative block aspect-video w-full overflow-hidden rounded-[24px] bg-panel md:rounded-[32px]"
        >
          {isInView && (
            <video
              src="/videos/showreel.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/20 transition group-hover:bg-black/30">
            <span className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition group-hover:scale-105">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path fill="#fff" d="M22.19 10.95 2.99.15A1.2 1.2 0 0 0 1.2 1.2v21.6a1.2 1.2 0 0 0 1.79 1.05l19.2-10.8a1.2 1.2 0 0 0 0-2.1" />
              </svg>
            </span>
            <span className="text-body-14 uppercase tracking-wide text-white/80">
              Watch now
            </span>
          </div>
        </a>
      </Reveal>
    </section>
  );
}
