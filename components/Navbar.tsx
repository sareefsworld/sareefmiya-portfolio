"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Works" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 40, delay: 2 }}
      className="fixed inset-x-0 top-0 z-50 bg-surface/90 backdrop-blur"
    >
      <div className="container-1200 flex items-center justify-between py-6">
        <Link href="/" data-cursor-hover className="text-h4 text-ink">
          Sareef
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-cursor-hover
              className="text-body-16 text-ink transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            type="button"
            data-cursor-hover
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-none flex-col items-center justify-center gap-1.5 rounded-lg bg-panel md:hidden"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
              className="block h-0.5 w-5 bg-white"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-hairline bg-surface md:hidden"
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
