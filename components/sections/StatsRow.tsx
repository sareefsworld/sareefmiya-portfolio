import SingleCounter from "@/components/SingleCounter";

type Stat = { target: number; suffix?: string; label: string };

export default function StatsRow({
  stats,
  alt = false,
}: {
  stats: Stat[];
  alt?: boolean;
}) {
  return (
    <section className={alt ? "border-t border-hairline bg-page py-10 md:py-14" : "bg-page py-10 md:py-14"}>
      <div className="container-1200 grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4">
        {stats.map((stat) => (
          <SingleCounter
            key={stat.label}
            target={stat.target}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
}
