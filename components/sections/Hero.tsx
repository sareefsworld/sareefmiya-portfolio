"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Preloader from "@/components/Preloader";
import ParticleImage, { type ParticleImageHandle } from "@/components/ParticleImage";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// NOTE: touch used to call ScrollTrigger.normalizeScroll(true) here — it
// smooths the jank iOS/Android browser chrome (address bar, etc.) causes
// for *pinned* ScrollTriggers. Touch no longer pins (see the comment above
// the useGSAP hook below), so it's not needed for that anymore — and it
// was actively counterproductive: normalizeScroll nudges the page's
// scroll position by ~1px as it sets up, which on the short mobile ash
// corridor was enough to cross ParticleImage's reveal threshold and swap
// in the particle canvas before the user had scrolled at all, defeating
// "crisp photo at rest." Removed rather than reintroduced.

// Ash progress (0 -> 1) past which the "Turning ideas into digital
// experiences" annotation starts fading — reaches 0 opacity exactly as the
// ash reaches 1, and reverses on scroll-up since it's read straight off
// live scrub progress every tick.
const ANNOTATION_FADE_START = 0.7;

// Touch only: how much scroll drives the ash, as a fraction of the
// viewport height. Unlike desktop, touch does NOT pin the hero — the ash
// plays out over the hero's own natural scroll instead of a reserved
// dead-space corridor, so the section below sits flush against the hero
// with zero gap (the trade-off: the hero is also physically scrolling
// while it turns to ash, instead of holding still). Desktop is untouched
// — see the isHandheld branch below. Sized generously (spread over
// nearly half a screen of scroll) so the dissolve reads as a slow, deliberate
// transition rather than snapping to full ash in the first few pixels of
// scroll — it's still well within how far the photo stays on screen.
const MOBILE_ASH_VH = 45;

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
  const particleRef = useRef<ParticleImageHandle>(null);
  const annotationRef = useRef<HTMLDivElement>(null);

  const reducedMotion = usePrefersReducedMotion();

  // Single source of truth for the whole hero's scroll sequencing.
  //
  // Desktop (pinned, progress 0 -> 1): the whole section is pinned in
  // place while the portrait disintegrates into ash (and reassembles on
  // scroll up); everything else stays put. The instant `end` is reached,
  // GSAP unpins and the section resumes normal document scroll, moving up
  // and away as one block. Because the unpin and the ash's 0->1 sweep are
  // driven by the exact same progress value, the ash is guaranteed to
  // finish exactly as the section starts leaving.
  //
  // Touch: deliberately NOT pinned. A pin always needs its own reserved
  // slice of scroll (the "corridor"), and on a short mobile viewport that
  // corridor shows up as dead blank space between the hero and the section
  // below before it's scrolled through. Skipping the pin means there's no
  // spacer at all — the hero flows straight into the next section with
  // zero gap — at the cost of the hero also physically scrolling while it
  // turns to ash, instead of freezing in place first.
  //
  // (An earlier version tried to fold the mobile "hero scrolls away" phase
  // into the pin, via a transform + collapsing the section's own height
  // once past. That doesn't work: the scroll space is reserved by the
  // pin-spacer GSAP wraps the section in, not by the section's own height,
  // and the spacer is sized once when the pin engages — shrinking the
  // section afterward doesn't shrink the spacer, so it had no effect on
  // where the next section actually landed. Not pinning on touch at all
  // sidesteps that entirely.)
  useGSAP(
    () => {
      // Reduced motion: no pin, no ash — the hero is a plain static
      // section from the very first frame, scrolling normally throughout.
      if (reducedMotion) return;
      if (!ref.current) return;

      const isHandheld = window.matchMedia("(pointer: coarse)").matches;
      // Desktop: how many viewport-heights of scroll drive the ash. Touch
      // doesn't use this; see `end` below.
      const desktopExtraVh = 1.6;
      // Barely any scrub smoothing — just enough to take the edge off raw
      // touch-scroll jitter. This used to be 0.35s, which on touch's short
      // (unpinned) ash range meant the shader's progress lagged well
      // behind the actual scroll position: users would scroll right past
      // the ash range before the visual catch-up finished, reading as "the
      // effect waits until I've scrolled halfway down the page." Desktop
      // stays fully tied to the scrollbar (no lag at all) since it's
      // pinned and has a much longer corridor to work with.
      const effectiveScrub = isHandheld ? 0.08 : true;

      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        // A function (not a fixed string) so it's re-measured on every
        // ScrollTrigger.refresh() — critical on mobile, where the
        // viewport height itself changes (address bar showing/hiding) on
        // top of the section's own height changing (fonts loading).
        //
        // Touch: MOBILE_ASH_VH of natural scroll drives the ash — no pin,
        // so this isn't a reserved corridor, just how much of the hero's
        // own (unpinned) scroll the 0->1 sweep is spread over.
        //
        // Desktop: purely the ash's own scroll budget (innerHeight *
        // desktopExtraVh). This used to also add the section's own
        // offsetHeight on top — but GSAP's pin-spacer *already* reserves
        // the pinned element's natural height on its own, independent of
        // whatever `end - start` is set to (confirmed by measuring the
        // live spacer: it was H + D, not just D). Adding offsetHeight
        // here counted it a second time, on top of that, producing a
        // dead corridor roughly one whole viewport-height taller than the
        // ash actually needs.
        end: () =>
          isHandheld
            ? `+=${window.innerHeight * (MOBILE_ASH_VH / 100)}`
            : `+=${window.innerHeight * desktopExtraVh}`,
        // Touch gets no pin at all — see the comment above this hook.
        pin: !isHandheld,
        // Avoids the small "jump" right as the pin engages on a fast
        // scroll/flick. Only meaningful when pin is actually on (desktop).
        anticipatePin: isHandheld ? 0 : 1,
        pinType: "fixed",
        scrub: effectiveScrub,
        onUpdate: (self) => {
          particleRef.current?.setProgress(self.progress);

          if (annotationRef.current) {
            const fade = gsap.utils.clamp(
              0,
              1,
              1 - (self.progress - ANNOTATION_FADE_START) / (1 - ANNOTATION_FADE_START),
            );
            annotationRef.current.style.opacity = String(fade);
          }
        },
      });

      // Mobile browsers resize the viewport as chrome (address bar, etc.)
      // settles after load, and web fonts can reflow text after first
      // paint — both can leave the pin measured against a stale layout,
      // which shows up as blank space where the next section should be.
      // Force a recalculation once things settle.
      const handleWindowLoad = () => ScrollTrigger.refresh();
      if (document.readyState === "complete") {
        requestAnimationFrame(handleWindowLoad);
      } else {
        window.addEventListener("load", handleWindowLoad, { once: true });
      }
      document.fonts?.ready?.then(handleWindowLoad).catch(() => {});

      // The address bar showing/hiding mid-scroll (and orientation
      // changes) keeps changing the viewport height on mobile well after
      // load — `end` is a function so it reads the live height, but only
      // ScrollTrigger.refresh() makes it re-run. Debounced so a burst of
      // resize events (common while the address bar animates) only
      // triggers one recalculation.
      let resizeTimer: ReturnType<typeof setTimeout>;
      const handleViewportResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
      };
      window.addEventListener("resize", handleViewportResize);
      window.addEventListener("orientationchange", handleViewportResize);
      window.visualViewport?.addEventListener("resize", handleViewportResize);

      return () => {
        clearTimeout(resizeTimer);
        window.removeEventListener("load", handleWindowLoad);
        window.removeEventListener("resize", handleViewportResize);
        window.removeEventListener("orientationchange", handleViewportResize);
        window.visualViewport?.removeEventListener("resize", handleViewportResize);
        trigger.kill();
      };
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={ref}
      id="home"
      // No forced height on mobile — the section sizes to its own content
      // (portrait + intro text + stats card), same as it always did
      // before any of this scroll-sequencing work. That's what keeps the
      // post-ash "hero scrolls away" phase short instead of costing a
      // full extra screen of dead scroll. Desktop keeps its own
      // `h-screen` treatment, untouched.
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col lg:landscape:flex-1">
        <div
          className="relative mt-0 flex items-start justify-center"
          style={{ height: "clamp(320px, 62vw, 720px)" }}
        >
          <h1
            style={{
              fontSize: "clamp(206px, 59.5vw, 865px)",
              letterSpacing: "0.005em",
              marginTop: "-10vw",
            }}
            className="text-display font-heading relative z-0 select-none bg-[linear-gradient(180deg,#ff0000_0%,transparent_100%)] bg-clip-text leading-[0.9] text-transparent"
          >
            PORTFOLIO
          </h1>

          <div className="absolute inset-x-0 bottom-0 z-20 h-full overflow-hidden">
            <ParticleImage
              ref={particleRef}
              src="/images/HeroImage.png"
              alt="Sareef Miya"
              priority
              className="h-full w-full"
            />
          </div>

        </div>
      </div>

      <div
        ref={annotationRef}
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
