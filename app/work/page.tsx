import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/Reveal";
import { workPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — Sareef Miya",
  description: "Selected branding and content design projects by Sareef Miya.",
};

export default function WorkPage() {
  return (
    <div className="pt-[140px]">
      <div className="container-1200 pb-14">
        <Reveal className="text-display">Work</Reveal>
        <Reveal delay={0.15} className="text-body-20 mt-4 max-w-xl text-body">
          A curated collection of projects that showcase my approach to design
          blending creativity.
        </Reveal>
      </div>

      <div className="container-1200 pb-16 md:pb-24">
        <div className="flex flex-wrap gap-4">
          {workPosts.map((post, i) => (
            <WorkCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
