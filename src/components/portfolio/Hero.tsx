import { useState } from "react";
import { ArrowDown, Download, FileText, MapPin, Sparkles } from "lucide-react";
import glassForm from "@/assets/glass-form.png";
import { RESUME_DATA } from "@/data/resumeData";
import { PROJECTS_DATA } from "@/data/projectsData";
import { CERTIFICATES_DATA } from "@/data/certificatesData";
import { Container } from "./Section";
import { ResumeModal } from "./ResumeModal";
import { RotatingCareerRoles } from "./RotatingCareerRoles";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeMode, setResumeMode] = useState<'pdf' | 'structured'>('pdf');
  const live = PROJECTS_DATA.filter((p) => p.isLive).length;
  const facts = [
    { v: String(PROJECTS_DATA.length), l: "Projects" },
    { v: String(live), l: "Live builds" },
    { v: String(CERTIFICATES_DATA.length), l: "Certificates" },
  ];

  return (
    <section id="top" className="relative pb-8 pt-20 md:pb-12 md:pt-28">
      <Container className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/50 bg-gradient-to-r from-sky-100/60 via-white/40 to-indigo-100/50 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-sky-950 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(45,65,95,0.06)] backdrop-blur-md">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-sky-600" aria-hidden />
            </span>
            <span>Open to product design & UI/UX internships</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl md:text-6xl">
            Sneha Maurya
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground/85 md:text-xl">
            AI Product Designer — UI/UX, product thinking and frontend.
          </p>

          {/* Rotating Career Identity Display */}
          <RotatingCareerRoles />

          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I frame the real user problem first, then design and build interfaces that make it disappear.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-solid group">
              View projects <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setResumeMode('structured');
                setResumeOpen(true);
              }}
              className="btn btn-glass group border-sky-200/50 bg-white/30 hover:bg-sky-50/50"
            >
              <FileText size={16} className="text-sky-600 transition-transform group-hover:scale-105" /> View CV
            </button>
            <a
              href={RESUME_DATA.cvConfig.pdfPath}
              download={RESUME_DATA.cvConfig.fileName}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setResumeMode('pdf');
                setResumeOpen(true);
              }}
              className="btn btn-glass group border-sky-200/50 bg-white/30 hover:bg-sky-50/50"
              aria-label="Download ATS Resume PDF and View"
            >
              <Download size={15} className="text-sky-600" /> Download Resume
            </a>
          </div>

          {/* Design System Metadata Chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-2 border-t border-sky-200/30 text-[11px] font-mono text-muted-foreground">
            <span className="flex items-center gap-1 rounded-md bg-white/50 px-2 py-0.5 border border-sky-200/50 text-sky-950 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Figma Tokens Sync
            </span>
            <span className="rounded-md bg-white/50 px-2 py-0.5 border border-sky-200/50 text-indigo-950 font-medium">
              WCAG AAA Contrast
            </span>
            <span className="rounded-md bg-white/50 px-2 py-0.5 border border-sky-200/50 text-purple-950 font-medium">
              Liquid Glass Optics
            </span>
            <span className="rounded-md bg-white/50 px-2 py-0.5 border border-sky-200/50 text-cyan-950 font-medium">
              Interactive Prototypes
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Interactive Designer Presence Tag */}
          <div className="absolute -top-4 right-4 z-20 hidden sm:flex items-center gap-2 rounded-full border border-indigo-300/80 bg-white/80 px-3 py-1 shadow-md backdrop-blur-md">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-indigo-600">
              <path d="M1 1L6 14L8.5 8.5L14 6L1 1Z" fill="currentColor" stroke="#3730A3" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
            <span className="text-xs font-semibold text-indigo-950">Sneha · Live Canvas</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
          </div>
          {/* Luminous 3D Glass Form Asset */}
          <img
            src={glassForm}
            alt=""
            aria-hidden
            width={1024}
            height={1024}
            className="pointer-events-none absolute -right-10 -top-16 w-[115%] max-w-none mix-blend-multiply opacity-90 [mask-image:radial-gradient(circle,black_52%,transparent_70%)]"
          />

          {/* Liquid Glass Stats & Info Panel - Light Colored Sky Tint */}
          <div className="glass-tint-sky glass-edge relative mt-8 sm:mt-12 rounded-3xl p-6 shadow-xl backdrop-blur-2xl">
            {/* Fine luminous reflection along the upper edge */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />

            <div className="flex items-center justify-between pb-3.5 border-b border-sky-200/40">
              <span className="eyebrow flex items-center gap-1.5 text-sky-800 font-bold">
                <Sparkles size={13} className="text-sky-600" /> Highlights
              </span>
              <span className="text-[0.75rem] font-semibold text-sky-900 bg-sky-200/50 px-2.5 py-0.5 rounded-full border border-sky-300/60 backdrop-blur-sm shadow-xs">
                2026 Ready
              </span>
            </div>

            <dl className="grid grid-cols-3 gap-2 py-3.5">
              {facts.map((f) => (
                <div
                  key={f.l}
                  className="rounded-2xl border border-sky-200/40 bg-gradient-to-br from-white/60 to-sky-100/40 p-2.5 text-center shadow-xs"
                >
                  <dd className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl bg-gradient-to-b from-sky-950 to-foreground/80 bg-clip-text">
                    {f.v}
                  </dd>
                  <dt className="meta mt-0.5 text-xs font-semibold text-sky-900/80">{f.l}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200/40 bg-white/40 px-3.5 py-2 text-xs sm:text-sm shadow-xs">
              <span className="font-semibold text-foreground/90">MCA · SIEM, 2024 — 2027</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-sky-800">
                <MapPin size={13} className="text-sky-600" aria-hidden /> Nashik, India
              </span>
            </div>
          </div>
        </div>
      </Container>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} defaultMode={resumeMode} />
    </section>
  );
}
