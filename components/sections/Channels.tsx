import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import SilverPlayButton from "@/components/SilverPlayButton";
import StatBars, { type ChannelStat } from "@/components/StatBars";
import { fromLeft, fromRight, riseIn, scaleIn } from "@/lib/motion";

type Platform = "YouTube" | "Instagram" | "TikTok";

type Channel = {
  platform: Platform;
  // Leave name out to keep the channel private: the card shows blurred decoy
  // text instead. Never put a real name here and blur it -- it would still be
  // readable in the page source.
  name?: string;
  stats: ChannelStat[];
  // Cards without an href render as plain (non-clickable) cards.
  href?: string;
};

// Glow colours for each platform's bars and badge.
const PLATFORM_THEME: Record<Platform, CSSProperties> = {
  YouTube: {
    "--bar-from": "#8a0000",
    "--bar-mid": "#ff0000",
    "--bar-to": "#ff5a3c",
    "--bar-glow": "rgba(255, 0, 0, 0.6)",
    "--bar-glow-soft": "rgba(255, 0, 0, 0.35)",
    "--bar-tip": "#ffb3a6",
    "--badge": "#ff3b30",
  } as CSSProperties,
  Instagram: {
    "--bar-from": "#833ab4",
    "--bar-mid": "#fd1d6c",
    "--bar-to": "#fcaf45",
    "--bar-glow": "rgba(253, 29, 108, 0.55)",
    "--bar-glow-soft": "rgba(131, 58, 180, 0.4)",
    "--bar-tip": "#ffd1a8",
    "--badge": "#fd1d6c",
  } as CSSProperties,
  TikTok: {
    "--bar-from": "#25f4ee",
    "--bar-mid": "#7c8cff",
    "--bar-to": "#fe2c55",
    "--bar-glow": "rgba(37, 244, 238, 0.5)",
    "--bar-glow-soft": "rgba(254, 44, 85, 0.4)",
    "--bar-tip": "#b8fffc",
    "--badge": "#25f4ee",
  } as CSSProperties,
};

// `fill` is how full each glowing bar gets (0-100). Add or remove entries freely —
// the grid rearranges itself for any number of channels.
const CHANNELS: Channel[] = [
  {
    platform: "YouTube",
    stats: [
      { label: "Subscribers", value: 228, suffix: "K+", fill: 95 },
      { label: "Views", value: 156.1, suffix: "M", decimals: 1, fill: 90 },
      { label: "Videos", value: 90, fill: 45 },
      { label: "Revenue", value: 8.1, prefix: "$", suffix: "K", decimals: 1, fill: 80 },
    ],
  },
  {
    platform: "YouTube",
    stats: [
      { label: "Subscribers", value: 74.7, suffix: "K+", decimals: 1, fill: 70 },
      { label: "Views", value: 148.6, suffix: "M", decimals: 1, fill: 88 },
      { label: "Videos", value: 35, fill: 25 },
      { label: "Revenue", value: 3.3, prefix: "$", suffix: "K", decimals: 1, fill: 50 },
    ],
  },
  {
    platform: "YouTube",
    stats: [
      { label: "Subscribers", value: 35, fill: 12 },
      { label: "Views", value: 6.2, suffix: "K", decimals: 1, fill: 18 },
      { label: "Videos", value: 4, fill: 8 },
    ],
  },
  {
    platform: "Instagram",
    stats: [
      { label: "Followers", value: 327, suffix: "K", fill: 95 },
      { label: "Views", value: 78, suffix: "M", fill: 70 },
      { label: "Posts", value: 68, fill: 38 },
    ],
  },
  {
    platform: "TikTok",
    stats: [
      { label: "Followers", value: 323, suffix: "K", fill: 94 },
      { label: "Views", value: 170.68, suffix: "M", decimals: 2, fill: 95 },
      { label: "Likes", value: 4.4, suffix: "M", decimals: 1, fill: 75 },
    ],
  },
];

// Twinkling star glints placed around the diamond heading.
const SPARKLES = [
  { top: "-8%", left: "4%", delay: "0s", scale: "1" },
  { top: "30%", left: "38%", delay: "0.9s", scale: "0.7" },
  { top: "-12%", left: "62%", delay: "1.6s", scale: "1.15" },
  { top: "55%", left: "88%", delay: "0.5s", scale: "0.8" },
  { top: "70%", left: "18%", delay: "2s", scale: "0.6" },
];

// Grid placement (6-col grid) so any number of cards fills the rows evenly:
// phones and desktop are 3 per row; a leftover row of 2 or 1 widens to fill.
function spanClass(index: number, total: number) {
  const rem = total % 3;
  const fromEnd = total - index;
  let three = "col-span-2 lg:col-span-2";
  if (rem === 2 && fromEnd <= 2) three = "col-span-3 lg:col-span-3";
  if (rem === 1 && fromEnd === 1) three = "col-span-6 lg:col-span-6";
  // Tablet is 2 per row; an odd last card spans the full row.
  const tablet = total % 2 === 1 && fromEnd === 1 ? "md:col-span-6" : "md:col-span-3";
  return `${three} ${tablet}`;
}

// Filler shown blurred in place of private channel names (varied lengths so the
// blurs don't all look identical).
const DECOY_NAMES = ["Xkdmwq Plorv", "Vbnreh Tqa", "Zmqwpx Lorkesd", "Qwvtk Bnmar", "Hrtmq Zxwlp"];

function ChannelCard({ channel, decoyIndex }: { channel: Channel; decoyIndex: number }) {
  const body = (
    <>
      <div className="flex items-start gap-4">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-2 py-0.5 text-[11px] leading-[1.7] text-white/80 md:gap-2 md:px-3 md:py-1 md:text-[14px]">
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--badge)] shadow-[0_0_8px_var(--badge)] md:h-2 md:w-2" />
            {channel.platform}
          </span>
          {channel.name ? (
            <h3 className="mt-2 truncate text-sm font-semibold text-ink md:mt-4 md:text-xl">{channel.name}</h3>
          ) : (
            <h3 className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-ink md:mt-4 md:gap-3 md:text-xl">
              <span className="sr-only">Private channel</span>
              {/* Decoy text only — the real name never reaches the page. */}
              <span aria-hidden className="select-none truncate blur-[5px] md:blur-[7px]">
                {DECOY_NAMES[decoyIndex % DECOY_NAMES.length]}
              </span>
              <span
                aria-hidden
                className="inline-flex flex-none items-center gap-1 rounded-full bg-white/10 p-1 text-xs font-medium text-white/70 md:px-2.5 md:py-0.5"
              >
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                {/* Phone cards are too narrow for the word, so they show just the lock. */}
                <span className="hidden md:inline">Private</span>
              </span>
            </h3>
          )}
        </div>
        {channel.href && (
          <span aria-hidden className="ml-auto text-2xl text-body transition group-hover:translate-x-1 group-hover:text-ink">
            &rarr;
          </span>
        )}
      </div>
      <div className="mt-3 md:mt-6">
        <StatBars stats={channel.stats} />
      </div>
    </>
  );

  const className =
    "group block h-full rounded-xl border border-hairline bg-surface p-2.5 transition max-[374px]:p-2 md:rounded-2xl md:p-7";
  const style = PLATFORM_THEME[channel.platform];

  if (!channel.href) {
    return (
      <div className={className} style={style}>
        {body}
      </div>
    );
  }

  return (
    <a
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label={`${channel.name ?? "Private channel"} on ${channel.platform}`}
      className={`${className} hover:-translate-y-1 hover:border-white/40`}
      style={style}
    >
      {body}
    </a>
  );
}

export default function Channels() {
  return (
    <section id="channels" className="bg-page pt-16 md:pt-24">
      <div className="container-1200">
        {/* Phones/tablets: title and plaque side by side, text below. Desktop: one row. */}
        <div className="mb-10 grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-4 lg:grid-cols-[auto_1fr_auto] lg:gap-x-8">
          <Reveal variants={fromLeft} className="text-h2">
            <span className="diamond-wrap">
              <span className="text-diamond">Channels I&apos;ve Grown</span>
              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="diamond-sparkle"
                  style={{ top: s.top, left: s.left, animationDelay: s.delay, scale: s.scale }}
                />
              ))}
            </span>
          </Reveal>
          <Reveal variants={scaleIn} delay={0.1} className="lg:justify-self-center">
            <SilverPlayButton className="gap-4! p-0! [--w:min(104px,calc(50vw-98px))]! md:[--w:150px]! lg:[--w:180px]!" />
          </Reveal>
          <Reveal
            variants={fromRight}
            delay={0.2}
            className="text-body-20 col-span-2 max-w-[300px] text-body lg:col-span-1"
          >
            Where I create, post and grow communities every day.
          </Reveal>
        </div>

        <div className="grid grid-cols-6 gap-2 max-[374px]:-mx-4 md:gap-4">
          {CHANNELS.map((channel, i) => (
            <Reveal
              key={`${channel.platform}-${i}`}
              variants={riseIn}
              delay={(i % 3) * 0.1}
              className={spanClass(i, CHANNELS.length)}
            >
              <ChannelCard channel={channel} decoyIndex={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
