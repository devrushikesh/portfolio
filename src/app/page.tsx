import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Process } from "@/components/process";
import { Notes } from "@/components/notes";
import { Contact } from "@/components/contact";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Process />
      <Notes />
      <Contact />
    </>
  );
}
