import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { fromLeft, fromRight } from "@/lib/motion";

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
    </div>
  );
}
