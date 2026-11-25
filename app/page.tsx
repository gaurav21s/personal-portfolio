import Hero from "@/components/Hero";
import Dock from "@/components/Dock";
import { About, Contact, Experience, Projects, Skills, Writing } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Writing />
      <Contact />
      <Dock />
    </main>
  );
}
