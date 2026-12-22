import { Briefcase, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { RESUME_DATA } from "@/data/resumeData";
import { Container, SectionHead } from "./Section";

export function Experience() {
  const exp = RESUME_DATA.startupExperience;

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-10 sm:py-14 md:py-16">
      <Container>
        <SectionHead
          id="experience"
          eyebrow="Experience & Education"
          title={
            <>
              Hands-on craft,{" "}
              <span className="font-editorial bg-gradient-to-r from-indigo-700 to-sky-700 bg-clip-text font-normal text-transparent">
                academic depth
              </span>
            </>
          }
          intro="Startup product design execution at StuMate alongside postgraduate studies in computer applications."
        />

        <div className="relative mt-8 sm:mt-10">
          {/* Luminous gradient timeline spine */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-[15px] top-4 w-[2px] rounded-full bg-gradient-to-b from-indigo-400 via-sky-400 to-cyan-300/60 md:left-[12.5rem]"
          />

          <ol className="space-y-5 sm:space-y-6">
            {exp && (
              <li className="relative grid gap-3 pl-10 md:grid-cols-[12.5rem_1fr] md:gap-10 md:pl-0">
                <div className="hidden pr-7 pt-5 text-right md:block">
                  <p className="font-mono text-xs font-bold text-indigo-800">{exp.period}</p>
                  <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-indigo-600">
                    Experience
                  </p>
                </div>

                <span
                  aria-hidden
                  className="absolute left-[15px] top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-gradient-to-tr from-indigo-600 to-sky-500 shadow-[0_0_16px_rgba(99,102,241,0.55)] md:left-[12.5rem]"
                />

                <article className="surface-lavender glass-edge relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/50 bg-indigo-200/75 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#1e1b4b]">
                      <Briefcase size={12} className="text-indigo-700" />
                      Startup · 0-to-1 MVP
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#1e1b4b] md:hidden">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0c2340] sm:text-2xl">
                    {exp.role} — <span className="text-indigo-800">{exp.company}</span>
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#1e2d52] sm:text-[0.95rem]">
                    {exp.description}
                  </p>

                  {exp.outcomes && exp.outcomes.length > 0 && (
                    <ul className="mt-5 grid gap-2.5 border-t border-indigo-400/35 pt-4 sm:grid-cols-2 sm:gap-x-6">
                      {exp.outcomes.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 rounded-xl border border-indigo-400/40 bg-indigo-200/55 px-3 py-2 text-[0.83rem] font-medium leading-snug text-[#1e1b4b] shadow-2xs"
                        >
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-700" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            )}

            {RESUME_DATA.education.map((edu, idx) => (
              <li
                key={edu.degree}
                className="relative grid gap-3 pl-10 md:grid-cols-[12.5rem_1fr] md:gap-10 md:pl-0"
              >
                <div className="hidden pr-7 pt-5 text-right md:block">
                  <p className="font-mono text-xs font-bold text-[#0c4a6e]">{edu.period}</p>
                  <p className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0369a1]">
                    Education
                  </p>
                </div>

                <span
                  aria-hidden
                  className={`absolute left-[15px] top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-white shadow-[0_0_14px_rgba(14,165,233,0.5)] md:left-[12.5rem] ${
                    idx === 0 ? "bg-sky-600" : "bg-cyan-500"
                  }`}
                />

                <article
                  className={`glass-edge rounded-[1.6rem] p-5 sm:p-6 ${
                    idx === 0 ? "surface-cyan" : "surface-ice"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-sky-200/75 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#082f49]">
                      <GraduationCap size={13} className="text-[#0369a1]" />
                      Formal Education
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#082f49] md:hidden">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-[#0c2340] sm:text-xl">
                    {edu.degree}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#2c4565] sm:text-sm">
                    <span className="font-semibold text-[#1e3a5f]">{edu.institution}</span>
                    <span aria-hidden className="text-sky-600/70">·</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0369a1]">
                      <MapPin size={12} aria-hidden />
                      {edu.location}
                    </span>
                  </div>

                  {edu.highlights.length > 0 && (
                    <p className="mt-3 border-t border-sky-400/35 pt-3 text-[0.84rem] leading-relaxed text-[#1e3a5f]">
                      {edu.highlights.slice(0, 2).join(" ")}
                    </p>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Luminous Prismatic Philosophy Quote Banner */}
        <blockquote className="surface-cobalt glass-edge mt-8 rounded-3xl px-6 py-6 text-center sm:mt-10 sm:px-10 sm:py-8">
          <p className="font-editorial mx-auto max-w-2xl text-xl font-normal leading-snug text-[#0c2340] sm:text-2xl md:text-[1.7rem]">
            “I got hooked on the moment a confusing screen suddenly makes sense — and I’ve been chasing it ever since.”
          </p>
          <footer className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0369a1]">
            User-centered · Rapid Prototyping · Design Systems · Vernacular AI
          </footer>
        </blockquote>
      </Container>
    </section>
  );
}
