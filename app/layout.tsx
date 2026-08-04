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

export const metadata: Metadata = {
  metadataBase: new URL("https://sareefmiya-portfolio.vercel.app"),
  title: "Sareef Miya",
  description:
    "Creating visual narratives that speak to the heart of brands. Social media manager, content creator and website designer based in the UAE.",
  twitter: {
    card: "summary_large_image",
  },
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
