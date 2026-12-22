import { useState } from "react";
import { ArrowDown, ArrowUpRight, Award, Download, FileText, GraduationCap, Sparkles } from "lucide-react";
import glassForm from "@/assets/glass-form.png";
import { RESUME_DATA } from "@/data/resumeData";
import { PROJECTS_DATA } from "@/data/projectsData";
import { CERTIFICATES_DATA } from "@/data/certificatesData";
import { Container } from "./Section";
import { ResumeModal } from "./ResumeModal";
import { RotatingCareerRoles } from "./RotatingCareerRoles";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeMode, setResumeMode] = useState<"pdf" | "structured">("pdf");

  const featured = PROJECTS_DATA.find((p) => p.id === "udyog-mitra") ?? PROJECTS_DATA[0];
  const secondary = PROJECTS_DATA.find((p) => p.id === "accessgap") ?? PROJECTS_DATA[1];
  const topAward =
    CERTIFICATES_DATA.find((c) => c.id === "nexaforge-1st-runner-up") ?? CERTIFICATES_DATA[0];
  const liveCount = PROJECTS_DATA.filter((p) => p.isLive).length;

  return (
    <section
      id="top"
      className="relative overflow-x-clip pb-10 pt-[6.75rem] sm:pb-12 sm:pt-[7.5rem] lg:pb-16 lg:pt-[7.75rem]"
    >
      <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[0.98fr_1.12fr] lg:gap-10">
        {/* ================= LEFT COLUMN: Expressive Futuristic Editorial ================= */}
        <div className="relative z-10 min-w-0">
          <div className="surface-cyan inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-[#082f49] sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-sky-700" aria-hidden />
            <span className="truncate">Open to product design &amp; UI/UX internships</span>
          </div>

          <h1 className="mt-4 text-[2.75rem] font-bold leading-[0.98] tracking-[-0.04em] text-[#0c2340] sm:mt-5 sm:text-6xl lg:text-[4.5rem]">
            Sneha{" "}
            <span className="font-editorial bg-gradient-to-r from-sky-700 via-indigo-700 to-cyan-700 bg-clip-text font-normal text-transparent">
              Maurya
            </span>
          </h1>

          <p className="mt-3 text-[0.96rem] font-semibold leading-snug text-[#163254] sm:mt-4 sm:text-[1.12rem]">
            AI Product Designer{" "}
            <span className="mx-1 text-sky-600" aria-hidden="true">|</span>{" "}
            UI/UX{" "}
            <span className="mx-1 text-sky-600" aria-hidden="true">|</span>{" "}
            AI-assisted Development
          </p>

          {/* Animated Rotating Availability Badge */}
          <RotatingCareerRoles />

          <p className="mt-4 max-w-[31rem] text-[0.93rem] leading-relaxed text-[#2c4565] sm:mt-5 sm:text-[1.05rem]">
            I turn ideas into thoughtfully designed digital experiences using design thinking and AI-assisted development.
          </p>

          {/* Expressive Liquid Glass CTAs */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#work"
              className="btn group col-span-2 w-full bg-gradient-to-r from-[#0c2340] via-[#075985] to-[#312e81] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_28px_-10px_rgba(12,35,64,0.48)] transition-all hover:brightness-110 sm:col-span-1 sm:w-auto sm:px-6"
            >
              <span>View Projects</span>
              <ArrowDown size={15} className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setResumeMode("structured");
                setResumeOpen(true);
              }}
              className="btn surface-ice group w-full px-3 font-semibold text-[#0c2340] hover:brightness-[1.03] sm:w-auto sm:px-5"
            >
              <FileText size={15} className="shrink-0 text-sky-700" />
              <span>View CV</span>
            </button>
            <a
              href={RESUME_DATA.cvConfig.pdfPath}
              download={RESUME_DATA.cvConfig.fileName}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setResumeMode("pdf");
                setResumeOpen(true);
              }}
              className="btn surface-lavender group w-full px-3 font-semibold text-[#2e1065] hover:brightness-[1.03] sm:w-auto sm:px-5"
              aria-label="Download ATS Resume PDF and View"
            >
              <Download size={15} className="shrink-0 text-indigo-700" />
              <span className="sm:hidden">Resume</span>
              <span className="hidden sm:inline">Download Resume</span>
            </a>
          </div>

          {/* Distinctive tinted craft badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold sm:mt-7">
            <span className="surface-lavender rounded-full px-3 py-1 text-[#3b0764]">Figma</span>
            <span className="surface-cyan rounded-full px-3 py-1 text-[#082f49]">Google AI Studio</span>
            <span className="surface-blush rounded-full px-3 py-1 text-[#831843]">Lovable</span>
            <span className="surface-ice rounded-full px-3 py-1 text-[#0c2340]">React &amp; Vercel</span>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: Artistic Layered 3D Composition ================= */}
        <div className="relative min-w-0 py-4 sm:py-6 lg:py-8">
          {/* Chromatic Prismatic Aura behind the 3D Stage */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[3rem] bg-[radial-gradient(60%_55%_at_65%_30%,rgba(56,189,248,0.34)_0%,rgba(129,140,248,0.22)_45%,rgba(45,212,191,0.16)_75%,transparent_100%)] blur-2xl"
          />

          {/* 3D Glass Sculpture Ornament — dimensional refraction behind top-right */}
          <img
            src={glassForm}
            alt=""
            aria-hidden
            width={1024}
            height={1024}
            className="pointer-events-none absolute -right-6 -top-12 w-[55%] max-w-[230px] select-none opacity-65 mix-blend-multiply [mask-image:radial-gradient(circle,black_50%,transparent_76%)] sm:-right-10 sm:-top-16 sm:w-[70%] sm:max-w-[360px] sm:opacity-85 lg:-right-14 lg:-top-14 lg:w-[82%] lg:max-w-[420px]"
          />

          {/* Floating Refractive Glass Sphere Accent (Bottom-Left) */}
          <div
            aria-hidden
            className="animate-showcase-b pointer-events-none absolute -bottom-2 -left-4 hidden h-20 w-20 rounded-full border border-white/80 bg-gradient-to-br from-white/75 via-cyan-100/40 to-indigo-200/35 shadow-[0_18px_36px_-10px_rgba(14,165,233,0.3),inset_0_2px_4px_rgba(255,255,255,1)] backdrop-blur-md sm:block lg:h-24 lg:w-24"
          >
            <div className="ml-4 mt-3.5 h-3 w-5 -rotate-30 rounded-full bg-white/95 blur-[0.4px]" />
          </div>

          {/* 1. Primary Featured Project Showcase */}
          <div className="relative z-10 mx-auto max-w-[540px] lg:ml-6 lg:mr-2 lg:max-w-none">
            <a
              href="#work"
              className="group surface-cobalt glass-edge block overflow-hidden rounded-[1.5rem] p-2 transition-all duration-500 ease-out sm:rounded-[1.75rem] sm:p-2.5 lg:rotate-[0.8deg] lg:hover:rotate-0 lg:hover:-translate-y-1"
              aria-label={`Explore featured project: ${featured.title}`}
            >
              {/* Frosted Window Bar */}
              <div className="mb-1.5 flex items-center justify-between gap-2 px-2 py-1 text-[10.5px]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="truncate rounded-full border border-sky-300/60 bg-sky-100/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#0c4a6e]">
                  udyog-mitra-qotd.vercel.app
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-bold text-emerald-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden />
                  Live
                </span>
              </div>

              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.1rem] border border-sky-200/80 bg-[radial-gradient(circle_at_50%_30%,#FFFFFF_0%,#FFF4EC_58%,#FBE5D8_100%)] p-2.5 pb-4 sm:rounded-[1.25rem] sm:p-4 sm:pb-6">
                <div className="h-full overflow-hidden rounded-[1rem] border border-orange-950/12 bg-white shadow-[0_18px_36px_-14px_rgba(124,45,18,0.28)]">
                  <img
                    src="/assets/aistudio/image_5c73169d.png"
                    alt={`Screenshot of ${featured.title}`}
                    className="h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-[#081b33]/80 via-[#081b33]/35 to-transparent"
                />
                <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyan-200">
                      Flagship AI Product
                    </p>
                    <p className="truncate text-sm font-bold tracking-tight sm:text-base">
                      {featured.title}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/55 bg-sky-500/35 backdrop-blur-md transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </a>

            {/* 2. Peeking Secondary Project Card (AccessGap) */}
            <a
              href="#work"
              className="group surface-teal glass-edge mt-3 hidden overflow-hidden rounded-2xl p-1.5 transition-all duration-300 hover:-translate-y-1 sm:block lg:absolute lg:-bottom-10 lg:-left-6 lg:z-20 lg:mt-0 lg:w-[218px] lg:-rotate-3 lg:hover:rotate-0"
              aria-label={`Preview second flagship project: ${secondary.title}`}
            >
              <div className="overflow-hidden rounded-xl border border-teal-200/80 bg-white">
                <img
                  src="/assets/aistudio/image_4651e7c8.png"
                  alt={`Preview of ${secondary.title}`}
                  className="aspect-[1880/907] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-bold text-[#0c2340]">
                    {secondary.title}
                  </p>
                  <p className="truncate text-[9.5px] font-semibold text-teal-800">
                    Accessibility · Live
                  </p>
                </div>
                <ArrowUpRight size={13} className="shrink-0 text-teal-800" />
              </div>
            </a>

            {/* 3. Supporting Floating Glass Elements */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3 lg:mt-5 lg:flex lg:items-start lg:justify-end lg:gap-3">
              {/* Floating Stats Card */}
              <div className="surface-cyan animate-showcase-b rounded-2xl p-3 sm:p-3.5 lg:absolute lg:-left-5 lg:top-10 lg:z-20 lg:w-[158px]">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#075985]">
                  Portfolio Pulse
                </p>
                <div className="mt-1.5 flex items-baseline gap-3.5">
                  <div>
                    <p className="text-2xl font-bold leading-none tabular-nums text-[#0c2340]">
                      {PROJECTS_DATA.length}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-[#1e3a5f]">Projects</p>
                  </div>
                  <div className="h-6 w-px bg-sky-500/40" aria-hidden />
                  <div>
                    <p className="text-2xl font-bold leading-none tabular-nums text-[#0f766e]">
                      {liveCount}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-[#115e59]">Live</p>
                  </div>
                </div>
              </div>

              {/* Floating Achievement Card */}
              <a
                href="#achievements"
                className="surface-amber animate-showcase-a group block rounded-2xl p-3 transition-transform hover:-translate-y-1 sm:p-3.5 lg:z-20 lg:-mt-8 lg:w-[242px] lg:rotate-[1.5deg] lg:hover:rotate-0"
              >
                <div className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/60 bg-amber-200/80 text-amber-900 shadow-2xs">
                    <Award size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-amber-900">
                      1st Runner-Up · {topAward.year}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs font-bold text-[#0c2340] group-hover:text-sky-900">
                      {topAward.issuer}
                    </p>
                    <p className="truncate text-[10px] font-medium text-[#451a03]/80">
                      National AI Prompt Challenge
                    </p>
                  </div>
                </div>
              </a>

              {/* Education Pill on mobile/tablet */}
              <div className="surface-lavender col-span-2 flex items-center gap-2 rounded-full px-3.5 py-2 lg:hidden">
                <GraduationCap size={14} className="shrink-0 text-indigo-800" />
                <span className="truncate text-xs font-semibold text-[#1e1b4b]">
                  MCA · SIEM (2024–27) · Nashik
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} defaultMode={resumeMode} />
    </section>
  );
}
