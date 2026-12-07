import Image from "next/image";

const LATTE_ART = [
  "/images/latte-art-1.jpg",
  "/images/latte-art-2.jpg",
  "/images/latte-art-3.jpg",
  "/images/latte-art-4.jpg",
  "/images/latte-art-5.jpg",
  "/images/latte-art-6.jpg",
];

// Auto-scrolling strip. The set is rendered twice and shifted by -50%, so each
// slide carries its own right margin (not a flex gap) to keep the loop seamless.
export default function LatteArtSlider() {
  return (
    <div
      className="group overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="flex w-max [animation:ticker-scroll_30s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[...LATTE_ART, ...LATTE_ART].map((src, i) => {
          const isCopy = i >= LATTE_ART.length;
          return (
            <div
              key={`${src}-${i}`}
              aria-hidden={isCopy}
              className="relative mr-4 aspect-[3/4] w-[220px] flex-none overflow-hidden rounded-2xl bg-panel lg:w-[300px]"
            >
              <Image
                src={src}
                alt={isCopy ? "" : `Latte art poured by Sareef Miya, ${i + 1}`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 300px, 220px"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
