export default function SocialLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-body-14 text-white/80 transition hover:-translate-y-0.5 hover:border-white hover:text-white"
    >
      {label}
    </a>
  );
}
