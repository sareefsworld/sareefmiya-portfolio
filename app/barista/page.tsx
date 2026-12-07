import type { Metadata } from "next";
import LatteArtSlider from "@/components/LatteArtSlider";
import Reveal from "@/components/Reveal";
import {
  baristaDetails,
  baristaExperience,
  baristaSkills,
  freelanceExperience,
} from "@/lib/content";
import { fromRight } from "@/lib/motion";

const description =
  "Sareef Miya — Dubai-based barista with 4+ years of experience in busy cafes in the UAE and Nepal, skilled in espresso, milk steaming, latte art and coffee machine care.";

export const metadata: Metadata = {
  title: "Barista",
  description,
  alternates: { canonical: "https://sareefmiya.com/barista" },
  openGraph: {
    title: "Barista — Sareef Miya",
    description,
    url: "https://sareefmiya.com/barista",
    siteName: "Sareef Miya",
    type: "profile",
  },
};

export default function BaristaPage() {
  return (
    <div className="pt-[140px]">
      <div className="container-1200 grid grid-cols-1 items-center gap-10 pb-16 md:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <Reveal className="text-display">Barista</Reveal>
          <Reveal delay={0.15} className="text-body-20 mt-4 max-w-2xl text-body">
            Dubai-based barista with 4+ years of hands-on experience in busy
            cafes in the UAE and Nepal. Skilled in espresso preparation, milk
            steaming, latte art and coffee machine care. Known for fast,
            friendly service, high hygiene standards and consistent drink
            quality during peak hours. Also brings social media and content
            creation skills that help cafes promote their drinks and events.
          </Reveal>
          <Reveal delay={0.25} className="text-body-16 mt-6 text-ink">
            Bur Juman, Dubai <span className="text-accent">—</span> Available to
            start immediately
          </Reveal>
          <Reveal delay={0.3} className="text-body-16 mt-4 text-body">
            Latte art from behind the bar: hearts, rosettas, tulips and swans,
            free-poured on espresso.
          </Reveal>
        </div>

        <Reveal variants={fromRight} delay={0.2} className="min-w-0">
          <LatteArtSlider />
        </Reveal>
      </div>

      <div className="container-1200 pb-16 md:pb-24">
        <Reveal className="text-h3 mb-8">Experience</Reveal>

        <div className="flex flex-col gap-4">
          {[...baristaExperience, freelanceExperience].map((job, i) => (
            <Reveal
              key={job.company}
              delay={i * 0.15}
              className="rounded-2xl bg-panel p-6 md:p-10"
            >
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <p className="text-h4">
                  {job.role}
                  <span className="text-body"> — {job.company}</span>
                </p>
                <p className="text-body-14 text-body">
                  {job.location} | {job.dates}
                </p>
              </div>
              <ul className="text-body-16 mt-5 flex flex-col gap-2 text-body">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="text-accent">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-h3 mt-16 mb-8 md:mt-24">
          Barista Skills
        </Reveal>
        <Reveal className="flex flex-wrap gap-3">
          {baristaSkills.map((skill) => (
            <span
              key={skill}
              data-cursor-hover
              className="text-body-16 rounded-full bg-panel px-5 py-3 text-ink transition hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-lg"
            >
              {skill}
            </span>
          ))}
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-24 md:grid-cols-3">
          {baristaDetails.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 0.1}
              className="rounded-2xl bg-panel p-6 md:p-8"
            >
              <p className="text-h5 mb-5">{group.title}</p>
              <ul className="text-body-16 flex flex-col gap-2 text-body">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
