import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const headingNow = localFont({
  src: "../Font/HeadingNowTrial-17Extrabold.ttf",
  variable: "--font-heading-now",
  weight: "700",
  display: "swap",
});

const moonlight = localFont({
  src: "../Font/Moonlight Regular.otf",
  variable: "--font-moonlight",
  weight: "400",
  display: "swap",
});

const siteDescription =
  "Creating visual narratives that speak to the heart of brands. Social media manager, content creator and website designer based in the UAE.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sareefmiya.com"),
  title: {
    default: "Sareef Miya",
    template: "%s — Sareef Miya",
  },
  description: siteDescription,
  keywords: [
    "Sareef Miya",
    "Sareef Miya portfolio",
    "social media manager UAE",
    "content creator UAE",
    "YouTube growth manager",
    "Instagram growth manager",
    "graphic designer UAE",
    "brand identity designer",
    "video editor and motion graphics",
    "Next.js web developer UAE",
    "website designer",
  ],
  authors: [{ name: "Sareef Miya", url: "https://sareefmiya.com" }],
  creator: "Sareef Miya",
  alternates: {
    canonical: "https://sareefmiya.com",
  },
  openGraph: {
    title: "Sareef Miya",
    description: siteDescription,
    url: "https://sareefmiya.com",
    siteName: "Sareef Miya",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sareef Miya",
  url: "https://sareefmiya.com",
  jobTitle: "Social Media Manager & Content Creator",
  description: siteDescription,
  image: "https://sareefmiya.com/opengraph-image.png",
  address: {
    "@type": "PostalAddress",
    addressCountry: "AE",
  },
  knowsAbout: [
    "Social Media Management",
    "YouTube Growth",
    "Instagram Growth",
    "Content Strategy",
    "Video Editing",
    "Motion Graphics",
    "Graphic Design",
    "Brand Identity Design",
    "Web Development",
    "Next.js",
    "React",
  ],
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Social Media Manager",
    },
    {
      "@type": "Occupation",
      name: "Content Creator",
    },
    {
      "@type": "Occupation",
      name: "Graphic Designer",
    },
    {
      "@type": "Occupation",
      name: "Web Developer",
    },
  ],
  award: "YouTube Silver Play Button (100,000+ subscribers)",
  sameAs: [
    "https://www.instagram.com/sareefz.17",
    "https://www.linkedin.com/in/sareef-miya-25305a2a7/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${headingNow.variable} ${moonlight.variable}`}
      data-scroll-behavior="smooth"
      data-theme="dark"
    >
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
