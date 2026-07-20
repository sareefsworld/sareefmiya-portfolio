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
              className="text-body-16 text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-body-14 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} sareef. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/terms-conditions" data-cursor-hover className="hover:text-white">
              Terms and conditions
            </Link>
            <Link href="/privacy-policy" data-cursor-hover className="hover:text-white">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
