import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
import WebProjectCard from "@/components/WebProjectCard";
import Reveal from "@/components/Reveal";
import { workPosts, webProjects } from "@/lib/content";

const description =
  "Branding, content design, and web development projects by Sareef Miya — brand identity, social creative, and full websites built end-to-end.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "https://sareefmiya.com/work" },
  openGraph: {
    title: "Work — Sareef Miya",
    description,
    url: "https://sareefmiya.com/work",
    siteName: "Sareef Miya",
    type: "website",
  },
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
            <Reveal
              key={post.slug}
              delay={(i % 4) * 0.15}
              className="basis-[calc(50%-8px)] grow-0 md:basis-[calc(25%-12px)]"
            >
              <WorkCard post={post} />
            </Reveal>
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
