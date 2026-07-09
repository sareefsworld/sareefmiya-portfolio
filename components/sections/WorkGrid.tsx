import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import { fromLeft, fromRight } from "@/lib/motion";
import { workPosts } from "@/lib/content";

export default function WorkGrid() {
  return (
    <section id="work" className="bg-page pt-16 pb-10 md:pt-24 md:pb-14">
      <div className="container-1200">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variants={fromLeft} className="text-h2">
            Projects i worked
          </Reveal>
          <Reveal variants={fromRight} delay={0.2} className="text-body-20 max-w-[300px] text-body">
            A curated collection of projects that showcase my approach to design blending creativity.
          </Reveal>
        </div>

        <div className="flex flex-wrap gap-4">
          {workPosts.map((post, i) => (
            <WorkCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
