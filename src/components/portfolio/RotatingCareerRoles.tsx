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
    // Check if user has reduced-motion preference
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
    }, 2200);

    return () => clearInterval(timer);
  }, [reducedMotion]);

  const currentRole = ROLES[index];

  return (
    <div
      aria-label={`Open to opportunities in: ${currentRole}`}
      className="mt-3.5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-sky-200/60 bg-gradient-to-r from-sky-50/70 via-white/60 to-indigo-50/60 px-3.5 py-1.5 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_4px_16px_-4px_rgba(45,65,95,0.08)] backdrop-blur-xl sm:gap-2.5 sm:px-4 sm:py-2"
    >
      {/* Subtle pulsing indicator */}
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="absolute h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
        <span className="relative h-2 w-2 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-[0_0_6px_rgba(56,189,248,0.7)]" />
      </span>

      {/* Small static label */}
      <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">
        OPEN TO OPPORTUNITIES IN
      </span>

      <span className="hidden font-mono text-xs text-sky-300/80 sm:inline" aria-hidden="true">
        ·
      </span>

      {/* Animated Job Title Display */}
      <div
        className="relative h-6 min-w-[160px] overflow-hidden sm:min-w-[215px]"
        aria-live="polite"
      >
        <span
          className={`block text-xs font-bold tracking-tight text-foreground sm:text-sm md:text-[0.9375rem] ${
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

      {/* Subtle sequence progress indicator */}
      <span
        className="hidden rounded-md border border-sky-200/50 bg-white/60 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-900 shadow-2xs md:inline-block"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}/{String(ROLES.length).padStart(2, "0")}
      </span>
    </div>
  );
}
