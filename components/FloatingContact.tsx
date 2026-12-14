"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const CONTACTS = [
  {
    href: "https://api.whatsapp.com/send?phone=971582821447",
    label: "WhatsApp",
    icon: "/images/social-whatsapp.png",
  },
  {
    href: "https://www.instagram.com/sareefz.17",
    label: "Instagram",
    icon: "/images/social-instagram.png",
  },
  {
    href: "https://www.linkedin.com/in/sareef-miya-25305a2a7/",
    label: "LinkedIn",
    icon: "/images/social-linkedin.png",
  },
  {
    href: "mailto:Sareefmiya1717@gmail.com",
    label: "Email",
    icon: "/images/social-email.png",
  },
];

// Vertical distance between orbit slots, and how much scroll it takes to
// carry an icon through one full lap (front -> up -> behind -> gone -> front).
const SLOT_GAP = 64;
const SCROLL_PER_CYCLE = 700;

// Each icon sits at an evenly spaced phase around the same loop, offset by
// index/total, so as scroll advances they follow one another up and back
// instead of moving in lockstep.
function useOrbitStyle(scrollY: MotionValue<number>, index: number, total: number) {
  const progress = useTransform(scrollY, (v) => {
    const raw = v / SCROLL_PER_CYCLE + index / total;
    return raw - Math.floor(raw);
  });
  const y = useTransform(progress, (p) => -p * total * SLOT_GAP);
  const scale = useTransform(progress, (p) => 0.5 + 0.5 * Math.pow(1 - p, 1.4));
  const opacity = useTransform(progress, (p) => Math.pow(1 - p, 1.6));
  const zIndex = useTransform(progress, (p) => Math.round((1 - p) * 100));
  const pointerEvents = useTransform(progress, (p) => (p > 0.92 ? "none" : "auto"));
  return { y, scale, opacity, zIndex, pointerEvents };
}

export default function FloatingContact() {
  const { scrollY } = useScroll();
  const orbit0 = useOrbitStyle(scrollY, 0, CONTACTS.length);
  const orbit1 = useOrbitStyle(scrollY, 1, CONTACTS.length);
  const orbit2 = useOrbitStyle(scrollY, 2, CONTACTS.length);
  const orbit3 = useOrbitStyle(scrollY, 3, CONTACTS.length);
  const orbits = [orbit0, orbit1, orbit2, orbit3];

  // Only show once the hero section has been scrolled past, not on load.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    function heroBottom() {
      const hero = document.getElementById("home");
      return hero ? hero.offsetTop + hero.offsetHeight : 0;
    }
    let threshold = heroBottom();
    function handleResize() {
      threshold = heroBottom();
    }
    window.addEventListener("resize", handleResize);
    // Initial check runs in a frame callback rather than synchronously in the effect body.
    const frame = requestAnimationFrame(() => {
      setPastHero(scrollY.get() > threshold);
    });
    const unsubscribe = scrollY.on("change", (latest) => {
      setPastHero(latest > threshold);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      unsubscribe();
    };
  }, [scrollY]);

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8"
      style={{
        width: 56,
        height: CONTACTS.length * SLOT_GAP + 56,
        pointerEvents: pastHero ? "auto" : "none",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: pastHero ? 1 : 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      aria-hidden={!pastHero}
    >
      {CONTACTS.map((contact, i) => (
        <motion.div
          key={contact.label}
          className="absolute bottom-0 right-0"
          style={orbits[i]}
          initial={{ x: 40 }}
          animate={{ x: 0 }}
          transition={{ delay: 2.2 + i * 0.12, duration: 0.6, ease: "easeOut" }}
        >
          <a
            href={contact.href}
            target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={contact.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={contact.label}
            data-cursor-hover
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition hover:scale-110 hover:shadow-xl active:scale-95 md:h-14 md:w-14"
          >
            <Image
              src={contact.icon}
              alt={contact.label}
              width={28}
              height={28}
              className="h-6 w-6 object-contain md:h-8 md:w-8"
            />
          </a>
        </motion.div>
      ))}
    </motion.div>
  );
}
