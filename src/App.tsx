import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Achievements } from "@/components/portfolio/Achievements";
import { Journey } from "@/components/portfolio/Journey";
import { Contact } from "@/components/portfolio/Contact";
import { Atmosphere } from "@/components/portfolio/Atmosphere";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground selection:bg-sky-200/60 selection:text-foreground">
      {/* Luminous Liquid Atmosphere */}
      <Atmosphere />

      {/* Skip to projects accessible link */}
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ice-deep"
      >
        Skip to projects
      </a>

      {/* Floating Liquid Glass Navigation */}
      <Nav />

      {/* Main Sections: 1. Home, 2. Selected Work, 3. Experience & Education, 4. Skills & Tools, 5. Achievements, 6. The Road So Far, 7. Contact */}
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
