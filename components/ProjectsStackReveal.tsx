"use client";

import { useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import type { WorkPost } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(Flip, ScrollTrigger, useGSAP);

// The "insert at the front, everyone already-placed slides right" mechanic
// only has a well-defined meaning as a single, non-wrapping row — which is
// exactly what workPosts forms at the lg 4-column desktop layout (one item
// per column, one row, no wrap). Below lg it wraps to multiple rows, where
// "push right" stops making sense, so mobile/tablet gets the simpler
// rise-in-place treatment every other section already uses.
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

// Safe default while server-rendering: the simple mobile-style fallback,
// upgraded to the desktop stack once hydrated if the viewport qualifies.
function getDesktopServerSnapshot() {
  return false;
}

// How much scroll each card's reveal step consumes, in px. Chosen so the
// whole sequence (n cards) feels deliberate without dragging — see the
// ScrollTrigger `end` below.
const PX_PER_CARD = 220;

export default function ProjectsStackReveal({ posts }: { posts: WorkPost[] }) {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getDesktopServerSnapshot);
  const reducedMotion = usePrefersReducedMotion();

  if (!isDesktop || reducedMotion) {
    return (
      <div className="flex flex-wrap gap-4">
        {posts.map((post, i) => (
          <Reveal
            key={post.slug}
            delay={reducedMotion ? 0 : (i % 4) * 0.15}
            className="basis-[calc(50%-8px)] grow-0 md:basis-[calc(25%-12px)]"
          >
            <WorkCard post={post} />
          </Reveal>
        ))}
      </div>
    );
  }

  return <DesktopStack posts={posts} />;
}

function DesktopStack({ posts }: { posts: WorkPost[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const n = posts.length;
      const cards = cardRefs.current;
      // How many cards (counting from the end of `posts`, see revealUpTo)
      // are currently shown. Starts blank — nothing revealed until the
      // user scrolls into the pinned range below.
      let revealed = 0;

      cards.forEach((el) => {
        if (el) el.style.display = "none";
      });

      // Reveals in *reverse* content order (last post first) — because
      // each new card claims the leftmost slot and every already-revealed
      // card gets pushed one slot right, revealing back-to-front is what
      // makes the final, fully-revealed row land in the normal left-to-
      // right order the posts are authored in (first post ends up
      // leftmost once everything has appeared, exactly as it always was
      // before this effect existed).
      function revealUpTo(step: number) {
        const target = gsap.utils.clamp(0, n, step);
        if (target <= revealed) return;

        const state = Flip.getState(cards.filter((el): el is HTMLDivElement => !!el));

        for (let i = revealed; i < target; i++) {
          const el = cards[n - 1 - i];
          if (el) el.style.display = "";
        }
        revealed = target;

        Flip.from(state, {
          duration: 0.55,
          ease: "power3.out",
          absolute: true,
          onEnter: (elements) =>
            gsap.fromTo(
              elements,
              { opacity: 0, y: 70 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
            ),
        });
      }

      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        // The row starts at 0 height (every card is display:none), so
        // this measures from right where it naturally sits, just below
        // the heading. "top 95%" — engage almost the instant it enters
        // the viewport — keeps the first card's reveal close behind the
        // heading instead of waiting until the row has scrolled most of
        // the way up the screen, by which point the heading has already
        // scrolled out of view.
        start: "top 95%",
        end: () => `+=${n * PX_PER_CARD}`,
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          // The first card has to be showing the instant the pin engages
          // (progress 0) — otherwise there's a blank gap right under the
          // heading before anything appears. `Math.ceil(progress * n)`
          // gated the first reveal behind 1/n of the whole scroll range;
          // this instead reveals card 1 immediately and spaces the
          // remaining n-1 reveals evenly across the rest of the range.
          revealUpTo(Math.floor(self.progress * (n - 1)) + 1);
        },
      });

      return () => {
        trigger.kill();
        cards.forEach((el) => {
          if (!el) return;
          el.style.display = "";
          el.style.transform = "";
          el.style.opacity = "";
        });
      };
    },
    { scope: containerRef, dependencies: [posts.length] },
  );

  return (
    <div ref={containerRef} className="flex flex-wrap gap-4">
      {posts.map((post, i) => (
        <WorkCard
          key={post.slug}
          post={post}
          ref={(el: HTMLDivElement | null) => {
            cardRefs.current[i] = el;
          }}
          style={{ order: i }}
          className="basis-[calc(25%-12px)] grow-0"
        />
      ))}
    </div>
  );
}
