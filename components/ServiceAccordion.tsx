"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ServiceItem = {
  title: string;
  badges: string[];
  detail: string;
};

const SERVICES: ServiceItem[] = [
  {
    title: "Social Media Growth & Management",
    badges: ["Growth & Management"],
    detail:
      "I help businesses and creators grow their online presence by managing every stage of their social media strategy. From content planning and graphic design to video editing, publishing, and performance analysis, I create consistent, engaging content that drives audience growth and strengthens brand visibility.",
  },
  {
    title: "Brand Identity Design",
    badges: ["Role: Graphic Designer"],
    detail:
      "Create professional visual identities for businesses through logo design, brand guidelines, social media graphics, marketing materials, and promotional assets that build a strong and consistent brand presence across digital and print platforms.",
  },
  {
    title: "Business Website Development",
    badges: ["Role: Website Designer"],
    detail:
      "Design modern, responsive websites for businesses and personal brands using no-code platforms. Create user-friendly portfolio websites, landing pages, and business websites with mobile optimization, SEO best practices, and contact form integration.",
  },
  {
    title: "Tools & AI Workflow",
    badges: ["Creative", "Digital", "AI", "Vibe Coding", "Tools & Platforms"],
    detail:
      "Creative: video editing, motion graphics, color grading, graphic design, branding & thumbnail design. Digital: no-code website development, social media management, YouTube SEO, Instagram growth, content strategy. AI: ChatGPT, Claude, Gemini, Higgsfield, prompt engineering. Vibe Coding: building and shipping websites and tools using AI coding assistants like Claude Code and Cursor. Tools: Canva, CapCut, Figma, Framer, Notion.",
  },
];

export default function ServiceAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-white/10">
      {SERVICES.map((service, i) => (
        <div key={service.title}>
          <button
            type="button"
            data-cursor-hover
            onClick={() => setOpen(open === i ? -1 : i)}
            className="group flex w-full items-center gap-6 rounded-xl py-7 pl-3 text-left transition hover:bg-white/5 hover:pl-4"
          >
            <span className="text-body-14 w-8 text-white/40 transition group-hover:text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-h4 flex-1 text-white transition group-hover:text-accent">
              {service.title}
            </span>
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/30 text-white transition group-hover:border-accent group-hover:text-accent">
              <motion.span
                animate={{ rotate: open === i ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className="text-lg leading-none"
              >
                +
              </motion.span>
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="max-w-2xl pb-8 pl-14">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {service.badges.map((badge) => (
                      <span
                        key={badge}
                        className="text-body-14 rounded-full bg-white/10 px-3 py-1 text-accent"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <p className="text-body-16 text-white/70">{service.detail}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
