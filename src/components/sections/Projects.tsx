import { coverAvailability } from "@/lib/projects";
import { Section } from "@/components/ui/Section";
import { ProjectsGrid } from "./ProjectsGrid";

export function Projects() {
  // which cover images exist is decided on the server (build time)
  return (
    <Section id="projects">
      <ProjectsGrid covers={coverAvailability()} />
    </Section>
  );
}
