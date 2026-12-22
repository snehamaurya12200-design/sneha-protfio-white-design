import { useCallback, useEffect, useState } from "react";
import { Nav, type AppMode } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Achievements } from "@/components/portfolio/Achievements";
import { Journey } from "@/components/portfolio/Journey";
import { Contact } from "@/components/portfolio/Contact";
import { Atmosphere } from "@/components/portfolio/Atmosphere";
import { FreelanceStudio } from "@/components/freelance/FreelanceStudio";

function getModeFromPath(pathname: string): AppMode {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === "/freelance" ? "freelance" : "portfolio";
}

export default function App() {
  const [mode, setMode] = useState<AppMode>(() =>
    typeof window !== "undefined" ? getModeFromPath(window.location.pathname) : "portfolio",
  );

  useEffect(() => {
    const onPopState = () => {
      setMode(getModeFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.title =
      mode === "freelance"
        ? "Made by Sneha — Freelance Web Studio"
        : "Sneha Maurya — AI Product Designer & UI/UX Portfolio";
  }, [mode]);

  const handleNavigate = useCallback((nextMode: AppMode, hash?: string) => {
    const targetPath = nextMode === "freelance" ? "/freelance" : "/";
    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (currentPath !== targetPath || window.location.hash !== (hash ? `#${hash}` : "")) {
      window.history.pushState({ mode: nextMode }, "", nextUrl);
    }

    setMode(nextMode);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground selection:bg-sky-200/60 selection:text-foreground">
      {/* Luminous Liquid Atmosphere */}
      <Atmosphere />

      {/* Skip to main content accessible link */}
      <a
        href={mode === "freelance" ? "#studio-work" : "#work"}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ice-deep"
      >
        {mode === "freelance" ? "Skip to concept work" : "Skip to projects"}
      </a>

      {/* Floating Liquid Glass Dual-Mode Navigation */}
      <Nav mode={mode} onNavigate={handleNavigate} />

      {mode === "portfolio" ? (
        /* Personal Portfolio (Default: /) */
        <main className="relative z-10">
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Achievements />
          <Journey />
          <Contact onOpenStudio={() => handleNavigate("freelance")} />
        </main>
      ) : (
        /* Made by Sneha — Freelance Studio (/freelance) */
        <FreelanceStudio onSwitchToPortfolio={() => handleNavigate("portfolio")} />
      )}
    </div>
  );
}
