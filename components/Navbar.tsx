"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Works" },
  { href: "/barista", label: "Barista" },
  { href: "/contact", label: "Contact" },
];

// The fade is scrubbed directly off scroll position (not a timed animation),
// so it tracks however fast or slow the user actually scrolls over this
// distance, rather than always taking a fixed amount of time.
const FADE_DISTANCE = 260;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isBarista = pathname === "/barista";

  const opacity = useTransform(scrollY, [0, FADE_DISTANCE], [1, 0], { clamp: true });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled((prev) => {
      const next = latest >= FADE_DISTANCE;
      if (prev && !next) setOpen(false);
      return next;
    });
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 40, delay: 2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Positioning box for the menu trigger: only as tall as the bar, so the
          trigger doesn't shift when the open menu makes the header taller. */}
      <div className="relative">
        <motion.div style={{ opacity }} className="bg-surface/90 backdrop-blur">
          <div
            aria-hidden={scrolled}
            style={{ pointerEvents: scrolled ? "none" : "auto" }}
            className="container-1200 flex items-center justify-between py-6"
          >
            {isBarista ? (
              <span />
            ) : (
              <Link
                href="/"
                data-cursor-hover
                tabIndex={scrolled ? -1 : 0}
                className="flex flex-col text-[11px] font-medium uppercase leading-tight tracking-wider text-ink transition hover:text-accent"
              >
                <span className="text-[#ff0000]">Web Designer</span>
                <span>Digital Creator</span>
              </Link>
            )}

            <nav className="hidden items-center gap-10 md:flex">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor-hover
                  tabIndex={scrolled ? -1 : 0}
                  className="relative text-body-16 text-ink transition hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Mobile-only menu trigger; sits outside the fading bar so it stays
            put regardless of scroll. Desktop never shows a hamburger. */}
        <div className="pointer-events-none absolute inset-0 flex items-center md:hidden">
          <div className="container-1200 flex w-full justify-end py-6">
            <button
              type="button"
              data-cursor-hover
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="pointer-events-auto flex h-11 w-11 flex-none flex-col items-center justify-center gap-1.5 rounded-lg bg-panel"
            >
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
                className="block h-0.5 w-5 bg-white"
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                className="block h-0.5 w-5 bg-white"
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
                className="block h-0.5 w-5 bg-white"
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-hairline bg-surface"
          >
            <nav className="container-1200 flex flex-col gap-6 py-8">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor-hover
                  onClick={() => setOpen(false)}
                  className="text-h4 text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
