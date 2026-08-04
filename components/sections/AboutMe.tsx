import Image from "next/image";
import Reveal from "@/components/Reveal";
import Ticker from "@/components/Ticker";
import { fromRight } from "@/lib/motion";

export default function AboutMe() {
  return (
    <section id="about" className="bg-page pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="container-1200">
        <Reveal className="mb-16">
          <Ticker />
        </Reveal>

        <Reveal className="text-h2 mb-14">
          About <span className="text-body">Me</span>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <Reveal delay={0.15} className="text-body-20 max-w-2xl text-body">
            <p>
              I&apos;m Sareef, a UAE-based social media manager and content
              creator with 3+ years growing creator and brand accounts across
              YouTube and Instagram — currently managing communities of 186K+
              and 306K+ followers, and holding a YouTube Silver Play Button for
              crossing the 100K mark. My work spans the full pipeline behind a
              brand&apos;s online presence: short-form video editing, graphic
              design, brand identity systems, and web development — the range
              you&apos;ll see across the projects in this portfolio, from
              sneaker campaign key art to a complete coffee brand system.
              I&apos;m also a web developer and designer, building cool,
              modern websites to match.
            </p>
          </Reveal>

          <Reveal
            variants={fromRight}
            delay={0.25}
            className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl"
          >
            <Image
              src="/images/honor-youtube-silver-play.png"
              alt="YouTube Silver Play Button presented to Sareef Miya for passing 100,000 subscribers"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
