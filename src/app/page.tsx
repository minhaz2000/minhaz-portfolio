import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";

// Home page. Sections are added phase by phase in the order from the brief.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
    </>
  );
}
