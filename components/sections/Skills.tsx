import Reveal from "@/components/Reveal";
import ServiceAccordion from "@/components/ServiceAccordion";

export default function Skills() {
  return (
    <section className="bg-page py-12 md:py-20">
      <Reveal className="text-h2 container-1200 mb-14">Skills</Reveal>

      <Reveal className="container-1200">
        <div className="rounded-[32px] bg-dark-panel px-6 py-10 md:rounded-[47px] md:px-[73px] md:py-[73px]">
          <ServiceAccordion />
        </div>
      </Reveal>
    </section>
  );
}
