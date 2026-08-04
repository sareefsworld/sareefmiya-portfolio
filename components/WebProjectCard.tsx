"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";
import type { WebProject } from "@/lib/content";

export default function WebProjectCard({
  project,
  index,
}: {
  project: WebProject;
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
      variants={scaleIn}
      transition={{ delay: (index % 4) * 0.2 }}
      className="basis-[calc(50%-8px)] grow-0 md:basis-[calc(33.333%-11px)]"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-hover
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-panel transition duration-500 hover:shadow-2xl"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain object-top transition duration-500 md:group-hover:scale-105 md:group-hover:blur-[2px] md:group-hover:brightness-75"
        />
        <div className="absolute inset-0 hidden items-center justify-center opacity-0 transition duration-300 md:flex md:group-hover:opacity-100">
          <span className="inline-flex items-center justify-center rounded-full bg-surface px-6 py-3 text-body-14 font-medium text-ink">
            Visit Site
          </span>
        </div>
      </a>
      <div className="mt-4 flex items-center justify-center gap-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="inline-flex flex-none items-center justify-center rounded-full bg-panel px-6 py-3 text-body-14 font-medium text-white transition hover:bg-accent md:hidden"
        >
          Visit Site
        </a>
      </div>
    </motion.div>
  );
}
