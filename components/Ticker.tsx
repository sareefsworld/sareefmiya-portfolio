import Image from "next/image";

const LOGOS = [
  { src: "/images/logo-canva.png", alt: "Canva" },
  { src: "/images/logo-capcut.png", alt: "CapCut" },
  { src: "/images/logo-claude.png", alt: "Claude" },
  { src: "/images/logo-shopify.png", alt: "Shopify" },
  { src: "/images/logo-youtube.png", alt: "YouTube" },
  { src: "/images/logo-meta.png", alt: "Meta" },
];

export default function Ticker() {
  const track = [...LOGOS, ...LOGOS];

  return (
    <div
      className="group relative w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div className="flex w-max items-center gap-3 py-4 [animation:ticker-scroll_18s_linear_infinite] group-hover:[animation-play-state:paused] md:gap-6 md:py-6">
        {track.map((logo, i) => (
          <div
            key={`${logo.alt}-${i}`}
            className="flex h-14 w-24 flex-none items-center justify-center rounded-lg border border-hairline bg-white px-3 py-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:h-24 md:w-44 md:rounded-xl md:px-6 md:py-4"
          >
            <div className="relative h-full w-full">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(min-width: 768px) 176px, 96px"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
