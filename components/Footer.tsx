import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact us" },
];

export default function Footer() {
  return (
    <footer className="bg-panel text-white">
      <div className="container-1200 py-20">
        <p className="text-display leading-none text-white/90">Sareef</p>

        <nav className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-cursor-hover
              className="relative text-body-16 text-white/70 transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-body-14 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} sareef. All rights reserved.</span>
          <div className="flex gap-6">
            <Link
              href="/terms-conditions"
              data-cursor-hover
              className="transition hover:text-white hover:underline hover:underline-offset-4"
            >
              Terms and conditions
            </Link>
            <Link
              href="/privacy-policy"
              data-cursor-hover
              className="transition hover:text-white hover:underline hover:underline-offset-4"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
