import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

const description =
  "Get in touch with Sareef Miya for social media management, content creation, brand identity design, or web development.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "https://sareefmiya.com/contact" },
  openGraph: {
    title: "Contact — Sareef Miya",
    description,
    url: "https://sareefmiya.com/contact",
    siteName: "Sareef Miya",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-[100px]">
      <Contact />
    </div>
  );
}
