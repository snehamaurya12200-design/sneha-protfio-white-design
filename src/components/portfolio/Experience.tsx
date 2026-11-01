import { GraduationCap, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";
import { RESUME_DATA } from "@/data/resumeData";
import { Container, SectionHead } from "./Section";

export function Experience() {
  const exp = RESUME_DATA.startupExperience;

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-8 md:py-12">
      <Container>
        <SectionHead
          id="experience"
          eyebrow="Background & credentials"
          title="Experience & Education"
          intro="Academic foundations in computer applications, hands-on startup design execution at StuMate, and human-centered product craft."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8 items-start">
          {/* ======================================================== */}
          {/* 1. STARTUP EXPERIENCE & PERSONAL PHILOSOPHY (7 Cols)      */}
          {/* ======================================================== */}
          <div className="lg:col-span-7 space-y-6">
            {/* Startup Experience: StuMate */}
            {exp && (
              <div className="glass-edge relative rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/60 via-white/50 to-sky-50/40 p-6 sm:p-7 shadow-lg backdrop-blur-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/95 to-transparent"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100/80 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <Briefcase size={15} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-950">
                      Startup Experience · 0-to-1 MVP
                    </span>
                  </div>
                  <span className="rounded-full border border-indigo-200/80 bg-indigo-100/70 px-2.5 py-0.5 text-xs font-semibold text-indigo-950 shadow-2xs">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {exp.role} — <span className="text-indigo-600 font-bold">{exp.company}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85 sm:text-base">
                    {exp.description}
                  </p>
                </div>

                {exp.outcomes && exp.outcomes.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-indigo-200/50 bg-white/60 p-4 shadow-xs">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                      Key Contributions & Hand-off
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {exp.outcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Personal Product Philosophy Quote Card */}
            <div className="rounded-2xl border border-sky-200/60 bg-gradient-to-r from-sky-50/70 via-white/50 to-indigo-50/50 p-5 shadow-xs backdrop-blur-md">
              <p className="text-sm font-semibold leading-relaxed text-foreground sm:text-base italic">
                "I got hooked on the moment a confusing screen suddenly makes sense — and I've been chasing it ever since."
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                MCA student in Nashik bridging software architecture with empathetic UI/UX and vernacular AI workflows.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5 pt-1 border-t border-sky-200/40">
                <span className="rounded-full border border-sky-200/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-sky-950 shadow-2xs">
                  ✨ User-centered
                </span>
                <span className="rounded-full border border-indigo-200/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-950 shadow-2xs">
                  ⚡ Rapid Prototyping
                </span>
                <span className="rounded-full border border-purple-200/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-purple-950 shadow-2xs">
                  🎨 Systems Design
                </span>
                <span className="rounded-full border border-teal-200/70 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-teal-950 shadow-2xs">
                  🤖 Vernacular AI
                </span>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 2. EDUCATION & ACADEMIC BACKGROUND (5 Cols)               */}
          {/* ======================================================== */}
          <div className="lg:col-span-5">
            <div className="glass-tint-sky glass-edge relative rounded-3xl p-6 sm:p-7 shadow-xl backdrop-blur-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
              />

              <div className="flex items-center justify-between border-b border-sky-200/40 pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                    <GraduationCap size={16} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900">
                    Formal Education
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-sky-900/80 bg-sky-100/70 px-2 py-0.5 rounded-full border border-sky-200/60">
                  Computer Applications
                </span>
              </div>

              <ul className="mt-4 space-y-3.5">
                {RESUME_DATA.education.map((e) => (
                  <li
                    key={e.degree}
                    className="rounded-2xl border border-sky-200/60 bg-white/60 p-4 shadow-xs backdrop-blur-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold leading-snug text-foreground text-sm sm:text-base">
                        {e.degree}
                      </p>
                      <span className="shrink-0 rounded-md border border-sky-200/70 bg-sky-100/80 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-900">
                        {e.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-foreground/80">
                      {e.institution}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 rounded-xl border border-sky-200/50 bg-white/40 p-3 text-xs text-sky-950 font-medium">
                <span className="font-bold text-sky-900">Core Curriculum: </span>
                Data Structures, Software Engineering, Database Systems, Web Architectures, UI Design & HCI.
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
