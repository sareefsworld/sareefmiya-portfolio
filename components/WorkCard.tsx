"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";
import type { WorkPost } from "@/lib/content";

export default function WorkCard({
  post,
  index,
}: {
  post: WorkPost;
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
      variants={scaleIn}
      transition={{ delay: (index % 4) * 0.2 }}
      className={
        post.size === "wide"
          ? "w-full md:basis-[58%] md:grow"
          : "w-full md:basis-[40%] md:grow"
      }
    >
      <Link
        href={`/work/${post.slug}`}
        data-cursor-hover
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-panel"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/75 to-transparent p-6 text-white">
          <span className="text-body-14 uppercase tracking-wide text-white/70">
            {post.category}
          </span>
          <span className="text-h4">{post.title}</span>
        </div>
      </Link>
    </motion.div>
  );
}
