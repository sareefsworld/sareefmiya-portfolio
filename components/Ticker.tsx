import Image from "next/image";

const LOGOS = [
  { src: "/images/logo-canva.png", alt: "Canva" },
  { src: "/images/logo-capcut.png", alt: "CapCut" },
  { src: "/images/logo-shopify.png", alt: "Shopify" },
  { src: "/images/logo-youtube.png", alt: "YouTube" },
  { src: "/images/logo-meta.png", alt: "Meta" },
];

export default function Ticker() {
  const track = [...LOGOS, ...LOGOS];

  return (
    <div
      className="group relative mx-auto w-[76%] overflow-hidden md:w-[64%]"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div className="flex w-max items-center gap-2 py-4 [animation:ticker-scroll_18s_linear_infinite] group-hover:[animation-play-state:paused] md:gap-4 md:py-6">
        {track.map((logo, i) => (
          <div
            key={`${logo.alt}-${i}`}
            className="flex h-10 w-16 flex-none items-center justify-center rounded-lg border border-hairline bg-white px-2 py-1.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:h-16 md:w-28 md:rounded-xl md:px-4 md:py-3"
          >
            <div className="relative h-full w-full">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(min-width: 768px) 112px, 64px"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
