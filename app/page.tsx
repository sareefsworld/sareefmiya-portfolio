import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import StatusBar from "@/components/sections/StatusBar";
import Channels from "@/components/sections/Channels";
import WorkGrid from "@/components/sections/WorkGrid";
import StatsRow from "@/components/sections/StatsRow";
import AboutMe from "@/components/sections/AboutMe";
import Skills from "@/components/sections/Skills";
import Showreel from "@/components/sections/Showreel";
import Honors from "@/components/sections/Honors";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  description:
    "Sareef Miya — social media manager, content creator, graphic designer, and web developer based in the UAE. 3+ years growing 302K+ YouTube and 327K+ Instagram audiences.",
  alternates: {
    canonical: "https://sareefmiya.com",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <StatusBar />
      <Channels />
      <WorkGrid />
      <StatsRow
        stats={[
          { target: 302, suffix: "k+", label: "YouTube subscribers managed" },
          { target: 327, suffix: "k+", label: "Instagram followers managed" },
          { target: 3, suffix: "+", label: "Years of experience" },
          { target: 4, suffix: "", label: "Major platforms mastered" },
        ]}
      />
      <AboutMe />
      <Skills />
      <StatsRow
        alt
        stats={[
          { target: 120, suffix: "+", label: "Brands empowered with strategic design" },
          { target: 75, suffix: "%", label: "Average increase in user engagement" },
          { target: 3, suffix: "+", label: "Years of experience" },
          { target: 99, suffix: "%", label: "Project delivery satisfaction" },
        ]}
      />
      <Showreel />
      <Honors />
      <Contact />
    </>
  );
}
