import { useEffect, useState } from "react";
import { ArrowRight, FileText, Menu, X } from "lucide-react";
import { ModeToggle, type AppMode } from "./ModeToggle";
import { ResumeModal } from "./ResumeModal";

export type { AppMode };

const PORTFOLIO_LINKS = [
  { id: "top", label: "Home", shortLabel: "Home" },
  { id: "work", label: "Selected Work", shortLabel: "Work" },
  { id: "experience", label: "Experience", shortLabel: "Experience" },
  { id: "skills", label: "Skills", shortLabel: "Skills" },
  { id: "achievements", label: "Awards", shortLabel: "Awards" },
  { id: "journey", label: "Journey", shortLabel: "Journey" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
];

const FREELANCE_LINKS = [
  { id: "studio-top", label: "Overview", shortLabel: "Overview" },
  { id: "studio-services", label: "Services", shortLabel: "Services" },
  { id: "studio-work", label: "Concept Work", shortLabel: "Work" },
  { id: "studio-process", label: "Process", shortLabel: "Process" },
  { id: "studio-about", label: "About", shortLabel: "About" },
  { id: "studio-contact", label: "Contact", shortLabel: "Contact" },
];

export function Nav({
  mode,
  onNavigate,
}: {
  mode: AppMode;
  onNavigate: (nextMode: AppMode, hash?: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const links = mode === "portfolio" ? PORTFOLIO_LINKS : FREELANCE_LINKS;
  const [active, setActive] = useState(links[0].id);
  const [resumeOpen, setResumeOpen] = useState(false);
  const isFreelance = mode === "freelance";

  useEffect(() => {
    setActive(links[0].id);
    setOpen(false);
  }, [mode, links]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id);
          }
        });
      },
      { rootMargin: "-32% 0px -48% 0px" },
    );

    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/15 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <header className="fixed inset-x-0 top-2.5 z-50 px-3 sm:top-3.5 sm:px-4">
        <nav
          aria-label="Main"
          className={`glass-edge mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full border py-1.5 pl-3.5 pr-1.5 shadow-[0_16px_38px_-12px_rgba(12,45,98,0.22),0_4px_12px_-2px_rgba(12,45,98,0.09)] backdrop-blur-2xl transition-[background,border-color] duration-300 lg:gap-3 lg:pl-5 lg:pr-2 ${
            isFreelance
              ? "border-rose-300/75 bg-gradient-to-r from-sky-100/88 via-white/90 to-rose-100/88"
              : "border-sky-400/50 bg-gradient-to-r from-sky-100/90 via-blue-50/88 to-indigo-100/88"
          }`}
        >
          {/* Left: Luminous Brand Mark & Wordmark */}
          <a
            href={isFreelance ? "/freelance" : "/"}
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              onNavigate(mode, links[0].id);
            }}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold tracking-tight transition-opacity hover:opacity-85 sm:text-[0.95rem]"
          >
            <span aria-hidden className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span
                className={`absolute h-full w-full animate-ping rounded-full opacity-45 ${
                  isFreelance ? "bg-rose-400" : "bg-sky-500"
                }`}
              />
              <span
                className={`relative h-2 w-2 rounded-full ${
                  isFreelance
                    ? "bg-gradient-to-tr from-rose-500 to-pink-400 shadow-[0_0_8px_rgba(244,63,94,0.7)]"
                    : "bg-gradient-to-tr from-sky-600 to-indigo-600 shadow-[0_0_8px_rgba(2,132,199,0.75)]"
                }`}
              />
            </span>
            <span className="font-bold text-[#0c2340]">Sneha Maurya</span>
          </a>

          {/* Center: Full Navigation Destinations + Dual-Mode Toggle grouped cleanly */}
          <div className="hidden min-w-0 items-center gap-2 lg:flex xl:gap-3">
            <ul className="flex items-center gap-0.5">
              {links.map((l) => {
                const isCurrent = active === l.id;
                return (
                  <li key={l.id} className="shrink-0">
                    <a
                      href={`#${l.id}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className={`relative block whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-semibold transition-all duration-200 xl:px-2.5 2xl:px-3 2xl:text-[0.8125rem] ${
                        isCurrent
                          ? isFreelance
                            ? "bg-gradient-to-r from-rose-200/90 to-pink-100/90 text-rose-950 shadow-[0_3px_10px_-2px_rgba(190,24,93,0.22),0_0_0_1px_rgba(244,114,182,0.5)]"
                            : "bg-gradient-to-r from-sky-200/90 to-cyan-100/95 text-[#082f49] shadow-[0_3px_10px_-2px_rgba(3,105,161,0.24),0_0_0_1px_rgba(14,165,233,0.45)]"
                          : "text-[#264162] hover:bg-sky-200/55 hover:text-[#0c2340]"
                      }`}
                    >
                      <span className="xl:hidden">{l.shortLabel}</span>
                      <span className="hidden xl:inline">{l.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <span
              aria-hidden="true"
              className={`h-5 w-px shrink-0 ${isFreelance ? "bg-rose-200/80" : "bg-sky-200/85"}`}
            />

            <ModeToggle
              mode={mode}
              onSelect={(nextMode) => onNavigate(nextMode)}
              layoutId="mode-toggle-desktop"
            />
          </div>

          {/* Right Action */}
          <div className="flex shrink-0 items-center gap-1.5">
            {mode === "portfolio" ? (
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                aria-label="Open CV and Resume"
                className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-slate-900 to-sky-950 px-3 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_16px_-6px_rgba(15,23,42,0.45)] transition-all hover:brightness-110 active:scale-95 sm:h-9 sm:px-3.5 sm:text-[0.8125rem]"
              >
                <FileText size={13} className="shrink-0 opacity-90" />
                <span className="sm:hidden">CV</span>
                <span className="hidden sm:inline">CV View</span>
              </button>
            ) : (
              <a
                href="#studio-contact"
                className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-rose-600 to-pink-500 px-3 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_16px_-6px_rgba(225,29,72,0.4)] transition-all hover:brightness-105 active:scale-95 sm:h-9 sm:px-3.5 sm:text-[0.8125rem]"
              >
                <span className="sm:hidden">Enquire</span>
                <span className="hidden sm:inline">Start a Project</span>
                <ArrowRight size={13} className="shrink-0" />
              </a>
            )}
            <button
              type="button"
              className="glass-veil inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-foreground transition-colors hover:bg-white active:scale-95 sm:h-9 sm:w-9 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet: Compact Dual-Mode Toggle cleanly beneath Row 1 */}
        <div className="mx-auto mt-1.5 flex w-full max-w-7xl justify-center lg:hidden">
          <ModeToggle
            mode={mode}
            onSelect={(nextMode) => onNavigate(nextMode)}
            layoutId="mode-toggle-mobile"
            compact
          />
        </div>

        {/* Mobile / Tablet menu dropdown */}
        {open && (
          <ul
            id="mobile-menu"
            className={`glass-edge mx-auto mt-2 max-h-[calc(100dvh-7rem)] max-w-7xl space-y-0.5 overflow-y-auto rounded-2xl border p-2 shadow-2xl backdrop-blur-2xl sm:rounded-3xl sm:p-3 lg:hidden ${
              isFreelance
                ? "border-rose-300/75 bg-gradient-to-b from-sky-50/96 via-white/96 to-rose-50/96"
                : "border-sky-400/55 bg-gradient-to-b from-sky-100/95 via-blue-50/95 to-indigo-100/95"
            }`}
          >
            {links.map((l) => {
              const isCurrent = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-[0.9rem] font-semibold transition-colors sm:min-h-[44px] sm:rounded-2xl sm:px-4 ${
                      isCurrent
                        ? isFreelance
                          ? "bg-rose-200/80 text-rose-950 ring-1 ring-rose-400/55"
                          : "bg-sky-200/85 text-[#082f49] ring-1 ring-sky-500/45"
                        : "text-[#1e3a5f] hover:bg-sky-200/50 hover:text-[#0c2340]"
                    }`}
                  >
                    <span>{l.label}</span>
                    {isCurrent && (
                      <span
                        className={`h-2 w-2 rounded-full ${isFreelance ? "bg-rose-600" : "bg-[#0284c7]"}`}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="mt-1.5 border-t border-sky-200/50 pt-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setResumeOpen(true);
                }}
                className="btn btn-solid min-h-[42px] w-full justify-center"
              >
                <FileText size={15} /> View Resume &amp; CV
              </button>
            </li>
          </ul>
        )}
      </header>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </>
  );
}
