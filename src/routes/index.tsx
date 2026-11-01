import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Journey } from "@/components/portfolio/Journey";
import { Contact } from "@/components/portfolio/Contact";
import { Atmosphere } from "@/components/portfolio/Atmosphere";

const title = "Sneha Maurya — AI Product Designer · UI/UX Portfolio";
const description =
  "Portfolio of Sneha Maurya, an AI Product Designer focused on product thinking, UI/UX and digital experiences.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Atmosphere />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-4 focus:py-2">
        Skip to projects
      </a>
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Achievements />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
