import { useState, useEffect } from "react";

const ROLES = [
  "AI Product Designer",
  "Product Designer",
  "UI/UX Designer",
  "AI UX Designer",
  "Frontend Developer",
  "Web Developer",
  "Software Developer",
  "Software Development",
  "Data Analysis",
  "Software Testing",
];

export function RotatingCareerRoles() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!reducedMotion) {
        setIsAnimating(true);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % ROLES.length);
          setIsAnimating(false);
        }, 280);
      } else {
        setIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, 2400);

    return () => clearInterval(timer);
  }, [reducedMotion]);

  const currentRole = ROLES[index];

  return (
    <div
      aria-label={`Open to opportunities in: ${currentRole}`}
      className="surface-cyan mt-4 inline-flex max-w-full items-center gap-2.5 rounded-full px-3.5 py-1.5 sm:mt-5 sm:px-4 sm:py-2"
    >
      {/* Subtle live availability dot */}
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-600" />
      </span>

      <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0b4f7c] sm:text-[11px]">
        <span className="sm:hidden">Open to</span>
        <span className="hidden sm:inline">Open to</span>
      </span>

      <span className="h-3.5 w-px shrink-0 bg-sky-500/45" aria-hidden="true" />

      {/* Animated role title */}
      <div
        className="relative h-5 min-w-0 flex-1 overflow-hidden sm:h-[22px] sm:min-w-[185px] sm:flex-none"
        aria-live="polite"
      >
        <span
          className={`block truncate text-[0.8125rem] font-semibold leading-5 tracking-tight text-sky-950 sm:text-[0.875rem] sm:leading-[22px] ${
            reducedMotion
              ? ""
              : `transition-all duration-300 ease-out ${
                  isAnimating
                    ? "-translate-y-full opacity-0"
                    : "translate-y-0 opacity-100"
                }`
          }`}
        >
          {currentRole}
        </span>
      </div>

      <span
        className="hidden shrink-0 font-mono text-[10px] font-medium text-muted-foreground/80 min-[380px]:inline"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}/{String(ROLES.length).padStart(2, "0")}
      </span>
    </div>
  );
}
