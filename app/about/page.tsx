import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { fromLeft, fromRight } from "@/lib/motion";
import { baristaExperience, baristaSkills } from "@/lib/content";

const description =
  "Social media manager, content creator, graphic designer and web developer based in the UAE — 3+ years managing high-growth YouTube and Instagram accounts.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "https://sareefmiya.com/about" },
  openGraph: {
    title: "About — Sareef Miya",
    description,
    url: "https://sareefmiya.com/about",
    siteName: "Sareef Miya",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-[140px]">
      <div className="container-1200 grid grid-cols-1 items-center gap-12 pb-16 md:grid-cols-2 md:pb-24">
        <Reveal variants={fromLeft}>
          <p className="text-h5 mb-4 text-body">About</p>
          <h1 className="text-display mb-6">Sareef Miya</h1>
          <p className="text-body-20 max-w-lg text-body">
            I&apos;m a social media manager and content creator based in the
            UAE, with 3+ years of experience growing high-engagement creator
            and brand accounts. I currently manage communities of 186K+
            YouTube subscribers and 306K+ Instagram followers, and hold a
            YouTube Silver Play Button for crossing the 100K milestone.
          </p>
          <p className="text-body-20 mt-6 max-w-lg text-body">
            My work covers the full pipeline behind a brand&apos;s presence
            online — short-form content strategy, video editing, graphic
            design, and brand identity. I&apos;m also a web developer and
            designer, building cool, modern websites. The projects in this
            portfolio, from
            sneaker campaign key art to a complete coffee brand system, show
            that range in practice.
          </p>
          <p className="text-body-20 mt-6 max-w-lg text-body">
            Alongside that, I&apos;m a Dubai-based barista with 4+ years of
            hands-on experience in busy cafes in the UAE and Nepal, skilled in
            espresso preparation, milk steaming, latte art and coffee machine
            care.{" "}
            <Link
              href="/barista"
              data-cursor-hover
              className="text-ink underline decoration-accent/60 decoration-2 underline-offset-4 transition hover:text-accent"
            >
              See my full barista experience
            </Link>
            .
          </p>
          <Link
            href="/contact"
            data-cursor-hover
            className="text-body-16 mt-8 inline-flex items-center gap-2 rounded-full bg-panel px-8 py-4 text-white transition hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg"
          >
            Get in touch
          </Link>
        </Reveal>

        <Reveal
          variants={fromRight}
          delay={0.15}
          className="relative mx-auto aspect-[1878/1056] w-full max-w-2xl overflow-hidden rounded-2xl bg-surface"
        >
          <Image
            src="/images/HeroImage.png"
            alt="Portrait of Sareef Miya"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </Reveal>
      </div>

      <div className="container-1200 grid grid-cols-1 gap-10 pb-16 md:grid-cols-2 md:pb-24">
        <Reveal delay={0.2}>
          <p className="text-h5 mb-5 text-body">Barista Experience</p>
          <div className="flex flex-col gap-4">
            {baristaExperience.map((job) => (
              <div key={job.company} className="rounded-2xl bg-panel p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="text-h5">
                    {job.role}
                    <span className="text-body"> — {job.company}</span>
                  </p>
                  <p className="text-body-14 text-body">{job.dates}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-h5 mb-5 text-body">Barista Skills</p>
          <div className="flex flex-wrap gap-3">
            {baristaSkills.map((skill) => (
              <span
                key={skill}
                data-cursor-hover
                className="text-body-16 rounded-full bg-panel px-5 py-3 text-ink transition hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-lg"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
