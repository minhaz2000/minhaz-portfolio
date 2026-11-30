import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ResearchInterests } from "@/components/sections/ResearchInterests";
import { Publications } from "@/components/sections/Publications";
import { ResearchInProgress } from "@/components/sections/ResearchInProgress";
import { Experience } from "@/components/sections/Experience";

// Home page. Sections are added phase by phase in the order from the brief.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ResearchInterests />
      <Publications />
      <ResearchInProgress />
      <Experience />
    </>
  );
}
