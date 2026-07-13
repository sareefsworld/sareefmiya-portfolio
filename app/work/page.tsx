import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
import WebProjectCard from "@/components/WebProjectCard";
import Reveal from "@/components/Reveal";
import { workPosts, webProjects } from "@/lib/content";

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

        <Reveal className="text-h3 mt-16 mb-8 md:mt-24">
          Websites I&apos;ve Built
        </Reveal>
        <div className="flex flex-wrap gap-4">
          {webProjects.map((project, i) => (
            <WebProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
        <Reveal className="text-body-14 mt-4 text-body">
          This portfolio site was also designed &amp; built by me.
        </Reveal>
      </div>
    </div>
  );
}
