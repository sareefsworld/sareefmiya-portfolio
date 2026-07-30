import ScrollButton from "@/components/ScrollButton";

export default function StatusBar() {
  return (
    <div className="bg-page">
      <div className="container-1200 flex items-center justify-between gap-2 py-5 text-body-14 sm:gap-4">
        <span className="inline-flex items-center gap-2 font-medium">
          <span className="h-2 w-2 flex-none rounded-full bg-emerald-500" />
          Available For Work
        </span>

        <a
          href="https://www.instagram.com/sareefz.17"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="hidden text-body transition sm:inline hover:text-ink hover:underline hover:underline-offset-4"
        >
          @sareefz.17
        </a>

        <ScrollButton target="#work">
          <span className="hidden sm:inline">Scroll To View More</span>
          <span className="sm:hidden">Scroll</span>
        </ScrollButton>

        <span className="text-body">&copy;{new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
