import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { baristaExperience, baristaSkills } from "@/lib/content";

const description =
  "Sareef Miya — barista with 3+ years of experience making espresso-based and specialty drinks in busy cafés, skilled with espresso machines, milk steaming and latte art.";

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

const LATTE_ART = [
  "/images/latte-art-1.jpg",
  "/images/latte-art-2.jpg",
  "/images/latte-art-3.jpg",
  "/images/latte-art-4.jpg",
  "/images/latte-art-5.jpg",
  "/images/latte-art-6.jpg",
];

export default function BaristaPage() {
  return (
    <div className="pt-[140px]">
      <div className="container-1200 pb-14">
        <Reveal className="text-display">Barista</Reveal>
        <Reveal delay={0.15} className="text-body-20 mt-4 max-w-2xl text-body">
          Barista with 3+ years of experience making espresso-based and
          specialty drinks in busy cafés. Skilled with espresso machines and
          grinders, milk steaming and latte art, and at keeping drinks
          consistent during rushes. Friendly and reliable, with strong
          customer service and a focus on cleanliness, speed and accuracy.
          Also experienced in content creation and social media, so I can
          help promote a café&apos;s drinks and events online.
        </Reveal>
      </div>

      <div className="container-1200 pb-16 md:pb-24">
        <Reveal className="text-h3 mb-8">Experience</Reveal>

        <div className="flex flex-col gap-4">
          {baristaExperience.map((job, i) => (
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
                <p className="text-body-14 text-body">{job.dates}</p>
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

        <Reveal className="text-h3 mt-16 mb-4 md:mt-24">Latte Art</Reveal>
        <Reveal delay={0.1} className="text-body-16 mb-8 max-w-xl text-body">
          A few pours from behind the bar — hearts, rosettas, tulips and
          swans, free-poured on espresso.
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {LATTE_ART.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 3) * 0.1}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-panel"
            >
              <Image
                src={src}
                alt={`Latte art poured by Sareef Miya, ${i + 1}`}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 transition duration-300 group-hover:ring-accent/60" />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
