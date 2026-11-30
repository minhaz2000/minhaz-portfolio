import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/JsonLd";
import { articlesJsonLd, personJsonLd } from "@/lib/jsonld";
import { About } from "@/components/sections/About";
import { ResearchInterests } from "@/components/sections/ResearchInterests";
import { Publications } from "@/components/sections/Publications";
import { ResearchInProgress } from "@/components/sections/ResearchInProgress";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { ProjectsInProgress } from "@/components/sections/ProjectsInProgress";
import { Awards } from "@/components/sections/Awards";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Leadership } from "@/components/sections/Leadership";
import { GalleryTeaser } from "@/components/sections/GalleryTeaser";
import { Contact } from "@/components/sections/Contact";

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Home page. Sections are added phase by phase in the order from the brief.
export default function Home() {
  return (
    <>
      <JsonLd data={[personJsonLd(), ...articlesJsonLd()]} />
      <Hero />
      <About />
      <ResearchInterests />
      <Publications />
      <ResearchInProgress />
      <Experience />
      <Projects />
      <ProjectsInProgress />
      <Awards />
      <Skills />
      <Education />
      <Leadership />
      <GalleryTeaser />
      <Contact />
    </>
  );
}
