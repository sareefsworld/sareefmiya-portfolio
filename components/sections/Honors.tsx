import Image from "next/image";
import Reveal from "@/components/Reveal";
import { fromLeft, fromRight } from "@/lib/motion";

export default function Honors() {
  return (
    <section className="bg-page py-16 md:py-24">
      <div className="container-1200 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <Reveal variants={fromLeft}>
          <p className="text-h2">
            Honors &amp; <span className="text-body">achievements</span>
          </p>
          <p className="text-body-20 mt-6 max-w-md text-body">
            YouTube Silver Play Button — presented to Sareef Miya for passing
            100,000 subscribers.
          </p>
        </Reveal>

        <Reveal variants={fromRight} delay={0.15} className="relative aspect-square overflow-hidden rounded-2xl">
          <Image
            src="/images/honor-youtube-silver-play.png"
            alt="YouTube Silver Play Button presented to Sareef Miya for passing 100,000 subscribers"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
