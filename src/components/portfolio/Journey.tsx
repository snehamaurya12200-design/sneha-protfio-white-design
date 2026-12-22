import { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Compass,
  GraduationCap,
  Mail,
  Palette,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react";
import { MILESTONES } from "@/data/milestonesData";
import { Container, SectionHead } from "./Section";

type StageFilter = "all" | "foundations" | "building" | "horizon";

const CONFIGS: Record<
  string,
  {
    icon: typeof GraduationCap;
    stage: Exclude<StageFilter, "all">;
    tint: string;
    iconBox: string;
    dot: string;
    note: string;
  }
> = {
  foundation: {
    icon: GraduationCap,
    stage: "foundations",
    tint: "surface-ice",
    iconBox: "bg-sky-200/90 text-[#075985] border-sky-400/60",
    dot: "bg-sky-600 shadow-[0_0_12px_rgba(2,132,199,0.65)]",
    note: "Where computational thinking and database architecture first clicked.",
  },
  mca: {
    icon: Code2,
    stage: "foundations",
    tint: "surface-cobalt",
    iconBox: "bg-indigo-200/90 text-[#312e81] border-indigo-400/60",
    dot: "bg-indigo-600 shadow-[0_0_12px_rgba(79,70,229,0.65)]",
    note: "Deepening systems rigor while keeping people at the center of every screen.",
  },
  design: {
    icon: Palette,
    stage: "building",
    tint: "surface-blush",
    iconBox: "bg-pink-200/90 text-[#831843] border-pink-400/60",
    dot: "bg-pink-600 shadow-[0_0_12px_rgba(219,39,119,0.6)]",
    note: "The shift from asking “does it compile?” to “does it feel clear?”",
  },
  building: {
    icon: Rocket,
    stage: "building",
    tint: "surface-teal",
    iconBox: "bg-teal-200/90 text-[#115e59] border-teal-500/55",
    dot: "bg-teal-600 shadow-[0_0_12px_rgba(13,148,136,0.6)]",
    note: "Moving past tutorials to ship real interactive products on the web.",
  },
  hackathon: {
    icon: Trophy,
    stage: "horizon",
    tint: "surface-amber",
    iconBox: "bg-amber-200/90 text-amber-950 border-amber-500/55",
    dot: "bg-amber-600 shadow-[0_0_12px_rgba(217,119,6,0.6)]",
    note: "Learning to frame sharp problems and ship calm interfaces under pressure.",
  },
  next: {
    icon: Compass,
    stage: "horizon",
    tint: "surface-cyan",
    iconBox: "bg-cyan-200/90 text-[#155e75] border-cyan-500/55",
    dot: "bg-cyan-600 shadow-[0_0_12px_rgba(8,145,178,0.6)]",
    note: "Exploring voice-first, vernacular, and accessible AI product experiences.",
  },
};

const FILTERS: { id: StageFilter; label: string }[] = [
  { id: "all", label: "All (6)" },
  { id: "foundations", label: "Foundations" },
  { id: "building", label: "Design & Build" },
  { id: "horizon", label: "Awards & Next" },
];

export function Journey() {
  const [filter, setFilter] = useState<StageFilter>("all");
  const visible = MILESTONES.filter(
    (m) => filter === "all" || CONFIGS[m.id]?.stage === filter,
  );

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-10 sm:py-14 md:py-16">
      <Container>
        <SectionHead
          id="journey"
          eyebrow="My Journey"
          title={
            <>
              The road{" "}
              <span className="font-editorial bg-gradient-to-r from-cyan-700 via-sky-700 to-indigo-700 bg-clip-text font-normal text-transparent">
                so far
              </span>
            </>
          }
          intro="From computer applications roots to design systems, shipped apps, and AI product work."
          action={
            <div
              role="group"
              aria-label="Filter journey chapters"
              className="surface-ice no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-full p-1 sm:inline-flex sm:w-auto"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-semibold transition-all sm:min-h-0 sm:py-1.5 ${
                    filter === f.id
                      ? "bg-gradient-to-r from-[#0c2340] to-[#075985] text-white shadow-sm"
                      : "text-[#264162] hover:bg-sky-200/60 hover:text-[#0c2340]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        />

        {/* Colorful Translucent Milestone Cards in 2-Column Editorial Grid */}
        <ol className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
          {visible.map((milestone) => {
            const globalIdx = MILESTONES.findIndex((m) => m.id === milestone.id);
            const cfg = CONFIGS[milestone.id] ?? CONFIGS.foundation;
            const Icon = cfg.icon;

            return (
              <li key={milestone.id} className="min-w-0">
                <article
                  className={`group glass-edge flex h-full flex-col justify-between rounded-[1.75rem] p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${cfg.tint}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-2xs ${cfg.iconBox}`}
                        >
                          <Icon size={16} />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] font-bold text-[#0c2340]">
                            {String(globalIdx + 1).padStart(2, "0")} · {milestone.period}
                          </p>
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#2c4565]">
                            {milestone.tag}
                          </p>
                        </div>
                      </div>
                      <span className={`h-2.5 w-2.5 rounded-full ${cfg.dot}`} aria-hidden />
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0c2340]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-[0.89rem] leading-relaxed text-[#1e3a5f]">
                      {milestone.summary}
                    </p>
                    <p className="font-editorial mt-2.5 text-[0.94rem] text-[#075985]">
                      {cfg.note}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-500/20 pt-3 text-xs">
                    <span className="font-semibold text-[#2c4565]">
                      {milestone.points.join(" · ")}
                    </span>
                    {milestone.link && (
                      <a
                        href={milestone.link.href}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-400/55 bg-white/85 px-3 py-1 font-bold text-[#082f49] shadow-2xs transition-colors hover:bg-white"
                      >
                        <span>{milestone.link.label}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        {/* Luminous Next Destination Glass Banner */}
        <div className="surface-cyan glass-edge mt-8 flex flex-col justify-between gap-5 rounded-[1.85rem] p-6 sm:mt-10 sm:p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0e7490]">
              <Sparkles size={13} />
              Next Destination
            </p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0c2340] sm:text-2xl">
              AI Product Design &amp; Multimodal Interfaces
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#1e3a5f]">
              Seeking AI Product Design, Product Design, and UI/UX internships where expressive design craft, accessibility, and AI workflows meet real users.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a href="#work" className="btn btn-solid">
              <Rocket size={14} /> Explore Work
            </a>
            <a href="#contact" className="btn border border-sky-500/50 bg-white/85 font-semibold text-[#0c2340] shadow-2xs hover:bg-white">
              <Mail size={14} className="text-[#0369a1]" /> Let’s Connect
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
