import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import WebProjectCard from "@/components/WebProjectCard";
import { fromLeft, fromRight } from "@/lib/motion";
import { workPosts, webProjects } from "@/lib/content";

export default function WorkGrid() {
  return (
    <section id="work" className="bg-page pt-16 pb-10 md:pt-24 md:pb-14">
      <div className="container-1200">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variants={fromLeft} className="text-h2">
            Projects I&apos;ve Worked On
          </Reveal>
          <Reveal variants={fromRight} delay={0.2} className="text-body-20 max-w-[300px] text-body">
            A curated collection of projects that showcase my approach to design blending creativity.
          </Reveal>
        </div>

        {/* Static grid — no scroll-gated reveal, no pin, no animation. */}
        <div className="flex flex-wrap gap-4">
          {workPosts.map((post) => (
            <WorkCard
              key={post.slug}
              post={post}
              className="basis-[calc(50%-8px)] grow-0 md:basis-[calc(25%-12px)]"
            />
          ))}
        </div>

        <Reveal variants={fromLeft} className="text-h3 mt-16 mb-8 md:mt-24">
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
    </section>
  );
}
