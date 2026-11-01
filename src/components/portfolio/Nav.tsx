import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { ResumeModal } from "./ResumeModal";

const LINKS = [
  { id: "top", label: "Home" },
  { id: "work", label: "Selected Work" },
  { id: "experience", label: "Experience & Education" },
  { id: "skills", label: "Skills & Tools" },
  { id: "achievements", label: "Achievements" },
  { id: "journey", label: "The Road So Far" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" },
    );

    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
        <nav
          aria-label="Main"
          className="glass-edge mx-auto flex max-w-6xl items-center justify-between rounded-full border border-sky-200/60 bg-gradient-to-r from-sky-50/70 via-white/60 to-indigo-50/60 py-1.5 pl-4 pr-2 shadow-[0_16px_36px_-12px_rgba(45,65,95,0.08),0_4px_12px_-2px_rgba(45,65,95,0.04)] backdrop-blur-2xl sm:pl-5"
        >
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm font-semibold tracking-tight transition-opacity hover:opacity-90 sm:text-base"
          >
            <span
              aria-hidden
              className="relative flex h-2.5 w-2.5 items-center justify-center"
            >
              <span className="absolute h-full w-full animate-ping rounded-full bg-sky-400 opacity-40" />
              <span className="relative h-2 w-2 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
            </span>
            <span className="bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80 bg-clip-text font-bold">
              Sneha Maurya
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 xl:gap-1 md:flex">
            {LINKS.map((l) => {
              const isCurrent = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`relative rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 lg:px-3 lg:py-1.5 lg:text-[0.8125rem] ${
                      isCurrent
                        ? "bg-white/95 text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_2px_8px_-1px_rgba(45,65,95,0.08),0_0_0_1px_rgba(255,255,255,0.9)]"
                        : "text-muted-foreground hover:bg-white/40 hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="btn btn-solid btn-sm hidden sm:inline-flex shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_16px_-4px_rgba(25,35,55,0.35)]"
            >
              <FileText size={13} className="opacity-80" /> CV View
            </button>
            <button
              type="button"
              className="glass-veil inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-white/90 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu dropdown with frosted liquid glass */}
        {open && (
          <ul
            id="mobile-menu"
            className="glass-panel glass-edge mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl p-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            {LINKS.map((l) => {
              const isCurrent = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isCurrent
                        ? "bg-white text-foreground shadow-xs"
                        : "text-foreground/80 hover:bg-white/60 hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setResumeOpen(true);
                }}
                className="btn btn-solid w-full justify-center"
              >
                <FileText size={15} /> View Resume & CV
              </button>
            </li>
          </ul>
        )}
      </header>

      {/* Interactive Liquid Glass Resume Modal */}
      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </>
  );
}
