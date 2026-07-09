import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Sareef Miya",
  description: "Get in touch with Sareef Miya about your next project.",
};

export default function ContactPage() {
  return (
    <div className="pt-[100px]">
      <Contact />
    </div>
  );
}
