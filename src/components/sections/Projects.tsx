import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { PROJECTS } from "@/constants/content";
import { SectionId } from "@/constants/enums";

const HEADING_ID = "projects-heading";

export function Projects() {
  if (PROJECTS.length === 0) return null;

  return (
    <Section id={SectionId.Projects} labelledBy={HEADING_ID}>
      <SectionHeading id={HEADING_ID} title="Công trình gần đây" className="mb-8" />

      <ul className="grid gap-6 md:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <li key={`${project.location}-${index}`} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <div className="absolute inset-0">
              <SiteImage slot={project.imageSlot} sizes="(min-width: 768px) 33vw, 100vw" className="h-full pb-24" />
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white p-[18px]">
              <p className="font-display text-[22px] font-bold text-ochre">{project.location}</p>
              <h3 className="font-semibold">{project.title}</h3>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
