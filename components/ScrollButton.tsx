"use client";

export default function ScrollButton({
  target,
  children,
}: {
  target: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-cursor-hover
      onClick={() =>
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
      }
      className="group inline-flex items-center gap-2 text-body-14 font-medium uppercase tracking-wide text-ink transition hover:text-accent"
    >
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        className="translate-y-px transition-transform duration-300 group-hover:translate-y-1"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M4 6l4 4 4-4"
        />
      </svg>
    </button>
  );
}
