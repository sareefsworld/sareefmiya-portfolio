import Link from "next/link";
import Reveal from "@/components/Reveal";
import Ticker from "@/components/Ticker";
import { baristaExperience, baristaSkills } from "@/lib/content";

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
          <p className="mt-6">
            Alongside that, I&apos;m a Dubai-based barista with 4+ years of
            hands-on experience in busy cafes in the UAE and Nepal — skilled in
            espresso preparation, milk steaming, latte art and coffee machine
            care, with consistent drink quality during peak hours.{" "}
            <Link
              href="/barista"
              data-cursor-hover
              className="text-ink underline decoration-accent/60 decoration-2 underline-offset-4 transition hover:text-accent"
            >
              See my full barista experience
            </Link>
            .
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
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
    </section>
  );
}
