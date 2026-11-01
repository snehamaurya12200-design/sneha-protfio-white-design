import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  CornerDownRight,
  GraduationCap,
  Mail,
  Palette,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react";
import { MILESTONES, type Milestone } from "@/data/milestonesData";
import { Container, SectionHead } from "./Section";

/** Filter stage options */
type StageFilter = "all" | "academic" | "building" | "recognition";

interface MilestoneConfig {
  icon: typeof GraduationCap;
  chapter: string;
  number: string;
  iconBg: string;
  iconColor: string;
  categoryTag: string;
  cardVariant: "standard" | "emerald" | "amber";
  tintClass: string;
  badge?: {
    text: string;
    style: string;
  };
  personalNote?: string;
  metrics?: string[];
}

const MILESTONE_CONFIGS: Record<string, MilestoneConfig> = {
  foundation: {
    icon: GraduationCap,
    chapter: "Chapter 01",
    number: "01",
    iconBg: "bg-sky-500/15 border-sky-400/35",
    iconColor: "text-sky-700",
    categoryTag: "Undergraduate Foundations",
    cardVariant: "standard",
    tintClass: "bg-gradient-to-br from-sky-50/70 via-white/35 to-blue-50/45 border-sky-300/60 shadow-[0_6px_20px_-4px_rgba(14,165,233,0.1)]",
    personalNote: "Where computational thinking and database architecture first clicked.",
  },
  mca: {
    icon: Code2,
    chapter: "Chapter 01",
    number: "02",
    iconBg: "bg-indigo-500/15 border-indigo-400/35",
    iconColor: "text-indigo-700",
    categoryTag: "Master's Degree · Current",
    cardVariant: "standard",
    tintClass: "bg-gradient-to-br from-indigo-50/70 via-white/35 to-purple-50/45 border-indigo-300/60 shadow-[0_6px_20px_-4px_rgba(99,102,241,0.1)]",
    personalNote: "Bridging core computer science rigor with software architecture principles.",
  },
  design: {
    icon: Palette,
    chapter: "Chapter 02",
    number: "03",
    iconBg: "bg-purple-500/15 border-purple-400/35",
    iconColor: "text-purple-700",
    categoryTag: "The Empathy Awakening",
    cardVariant: "standard",
    tintClass: "bg-gradient-to-br from-pink-50/70 via-white/35 to-purple-50/45 border-pink-300/60 shadow-[0_6px_20px_-4px_rgba(217,70,239,0.1)]",
    badge: {
      text: "Key Turning Point ✦",
      style: "bg-purple-500/15 text-purple-800 border-purple-300/60 font-semibold",
    },
    personalNote: "“Clean code is only half the job — software must feel clear and welcoming.”",
  },
  building: {
    icon: Rocket,
    chapter: "Chapter 02",
    number: "04",
    iconBg: "bg-emerald-500/15 border-emerald-400/35",
    iconColor: "text-emerald-700",
    categoryTag: "Live Production Software",
    cardVariant: "emerald",
    tintClass: "bg-gradient-to-br from-emerald-50/70 via-white/35 to-teal-50/45 border-emerald-300/60 shadow-[0_6px_20px_-4px_rgba(16,185,129,0.1)]",
    badge: {
      text: "4 Deployed Products 🚀",
      style: "bg-emerald-500/15 text-emerald-900 border-emerald-400/60 font-semibold",
    },
    personalNote: "Moving beyond tutorials to ship real interactive React applications to users.",
    metrics: ["Your Life in Receipts", "Mood Money", "The First Week", "Udyog Mitra"],
  },
  hackathon: {
    icon: Trophy,
    chapter: "Chapter 03",
    number: "05",
    iconBg: "bg-amber-500/20 border-amber-400/40",
    iconColor: "text-amber-800",
    categoryTag: "Competitive Podiums",
    cardVariant: "amber",
    tintClass: "bg-gradient-to-br from-amber-50/75 via-white/35 to-yellow-50/50 border-amber-300/60 shadow-[0_6px_20px_-4px_rgba(245,158,11,0.1)]",
    badge: {
      text: "Top-10 & Runner-Up 🏆",
      style: "bg-amber-500/20 text-amber-950 border-amber-400/70 font-bold",
    },
    personalNote: "Validated problem-solving speed, high-fidelity UI execution, and team resilience.",
    metrics: [
      "1st Runner-Up (NexaForge)",
      "Rank 6th · 96/100 (Prompt Run)",
      "Rank #28 (WebRush)",
      "ISRO Hackathon",
    ],
  },
  next: {
    icon: Compass,
    chapter: "Chapter 03",
    number: "06",
    iconBg: "bg-cyan-500/15 border-cyan-400/35",
    iconColor: "text-cyan-700",
    categoryTag: "Frontier Focus",
    cardVariant: "standard",
    tintClass: "bg-gradient-to-br from-cyan-50/70 via-white/35 to-sky-50/45 border-cyan-300/60 shadow-[0_6px_20px_-4px_rgba(6,182,212,0.1)]",
    badge: {
      text: "Current Focus · Active",
      style: "bg-cyan-500/15 text-cyan-900 border-cyan-400/60 font-semibold",
    },
    personalNote: "Designing AccessGap & Udyog Mitra at the intersection of AI, voice, and vernacular UX.",
  },
};

// 3 logical pairs for the connected zigzag desktop layout
interface MilestonePair {
  left: Milestone;
  right: Milestone;
  turnaroundNote: string;
  stageKey: "academic" | "building" | "recognition";
}

const PAIRS: MilestonePair[] = [
  {
    left: MILESTONES[0],
    right: MILESTONES[1],
    turnaroundNote: "Turning Point: Discovering Empathy in Software ↴",
    stageKey: "academic",
  },
  {
    left: MILESTONES[2],
    right: MILESTONES[3],
    turnaroundNote: "Sprinting: Testing Products Under Competitive Pressure ↴",
    stageKey: "building",
  },
  {
    left: MILESTONES[4],
    right: MILESTONES[5],
    turnaroundNote: "The Horizon: Leading into AI Product Design ↴",
    stageKey: "recognition",
  },
];

export function Journey() {
  const [filter, setFilter] = useState<StageFilter>("all");
  const [activeMilestoneId, setActiveMilestoneId] = useState<string | null>(null);

  // Filtered pairs based on selected stage filter
  const visiblePairs = PAIRS.filter((pair) => {
    if (filter === "all") return true;
    return pair.stageKey === filter;
  });

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-8 md:py-12">
      <Container>
        {/* Section Header */}
        <SectionHead
          id="journey"
          eyebrow="Experience & evolution"
          title="The road so far"
          intro="A builder's journey tracing computer applications fundamentals, human-centered UI/UX awakening, 4 shipped React apps, competitive hackathon podiums, and the path to AI Product Design."
        />

        {/* Quick Glance Key Metrics Bar (Light Pastel Glass Tint) */}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-sky-200/50 bg-gradient-to-r from-sky-50/50 via-white/30 to-indigo-50/40 px-4 py-2 text-xs text-foreground/85 shadow-xs backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            <span className="font-semibold text-foreground">Academic Base:</span>
            <span>BBA-CA & MCA (SIEM)</span>
          </div>
          <span className="hidden text-foreground/30 sm:inline" aria-hidden="true">
            ·
          </span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-foreground">Shipped Code:</span>
            <span>4 Deployed React Products</span>
          </div>
          <span className="hidden text-foreground/30 sm:inline" aria-hidden="true">
            ·
          </span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="font-semibold text-foreground">Track Record:</span>
            <span>1st Runner-Up & Top-10 Finalist</span>
          </div>
          <span className="hidden text-foreground/30 sm:inline" aria-hidden="true">
            ·
          </span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />
            <span className="font-semibold text-foreground">Next Horizon:</span>
            <span>AI Product Design & Multimodal UI</span>
          </div>
        </div>

        {/* Interactive Stage Navigator / Filter & Quick Waypoint Scrubber */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter journey stages"
            className="inline-flex rounded-xl bg-white/45 p-1 backdrop-blur-md border border-sky-200/50 shadow-xs"
          >
            <button
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                filter === "all"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/50"
              }`}
            >
              Full Journey (6)
            </button>
            <button
              role="tab"
              aria-selected={filter === "academic"}
              onClick={() => setFilter("academic")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                filter === "academic"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/50"
              }`}
            >
              01–02 Academic Roots
            </button>
            <button
              role="tab"
              aria-selected={filter === "building"}
              onClick={() => setFilter("building")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                filter === "building"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/50"
              }`}
            >
              03–04 Design & Shipped Apps
            </button>
            <button
              role="tab"
              aria-selected={filter === "recognition"}
              onClick={() => setFilter("recognition")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                filter === "recognition"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/50"
              }`}
            >
              05–06 Hackathons & AI Horizon
            </button>
          </div>

          {/* Quick Waypoint Scrubber Nodes */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs font-mono font-semibold text-foreground/70">
            <span className="text-[0.6875rem] text-muted-foreground mr-1 font-sans">Trail:</span>
            {MILESTONES.map((m, idx) => {
              const isSelected = activeMilestoneId === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMilestoneId(isSelected ? null : m.id)}
                  onMouseEnter={() => setActiveMilestoneId(m.id)}
                  onMouseLeave={() => setActiveMilestoneId(null)}
                  className={`h-6 w-6 rounded-md border text-[0.6875rem] transition-all duration-200 flex items-center justify-center ${
                    isSelected
                      ? "border-sky-400 bg-sky-500 text-white shadow-xs scale-105"
                      : "border-white/40 bg-white/30 text-foreground/75 hover:bg-white/60 hover:text-foreground"
                  }`}
                  aria-label={`Jump to milestone 0${idx + 1}: ${m.title}`}
                >
                  {`0${idx + 1}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Connected Roadmap Canvas */}
        <div className="relative mt-8">
          {/* Mobile Vertical Route Line */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[15px] top-4 bottom-8 -translate-x-1/2 w-[2px] bg-gradient-to-b from-sky-400 via-purple-300 via-emerald-400 to-amber-400 opacity-70 md:hidden"
          />

          <div className="space-y-6 md:space-y-5">
            {visiblePairs.map((pair, pairIdx) => {
              const isLeftActive = activeMilestoneId === pair.left.id;
              const isRightActive = activeMilestoneId === pair.right.id;
              const isBridgeActive = isLeftActive || isRightActive;

              return (
                <div key={pairIdx} className="space-y-3 md:space-y-4">
                  {/* 2-Column Row for Desktop / Stack for Mobile */}
                  <div className="relative grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-7 items-stretch">
                    {/* Desktop Horizontal Route Bridge connecting paired cards */}
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute left-[calc(50%-2rem)] right-[calc(50%-2rem)] top-1/2 -translate-y-1/2 hidden md:block h-[2px] transition-all duration-300 z-10 ${
                        isBridgeActive
                          ? "bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-500 shadow-[0_0_8px_rgba(56,189,248,0.6)]"
                          : "bg-gradient-to-r from-sky-400/70 via-indigo-400/80 to-sky-400/70"
                      }`}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center z-20"
                    >
                      <span
                        className={`glass-journey-pill flex h-6 w-6 items-center justify-center rounded-full text-sky-700 shadow-xs border transition-all duration-300 ${
                          isBridgeActive
                            ? "border-sky-400 bg-white text-sky-600 scale-110 shadow-sm"
                            : "border-white/60 bg-white/70"
                        }`}
                      >
                        <ArrowRight size={12} strokeWidth={2.5} />
                      </span>
                    </div>

                    {/* Left Column Milestone */}
                    <div className="relative pl-8 md:pl-0">
                      {/* Mobile Node Dot */}
                      <span
                        aria-hidden
                        className={`absolute left-[7px] top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white transition-colors duration-200 shadow-xs md:hidden ${
                          isLeftActive ? "bg-sky-600 scale-110" : "bg-sky-500"
                        }`}
                      />
                      <MilestoneCard
                        milestone={pair.left}
                        isActive={isLeftActive}
                        onFocusChange={(active) =>
                          setActiveMilestoneId(active ? pair.left.id : null)
                        }
                      />
                    </div>

                    {/* Right Column Milestone */}
                    <div className="relative pl-8 md:pl-0">
                      {/* Mobile Node Dot */}
                      <span
                        aria-hidden
                        className={`absolute left-[7px] top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white transition-colors duration-200 shadow-xs md:hidden ${
                          isRightActive ? "bg-indigo-600 scale-110" : "bg-indigo-500"
                        }`}
                      />
                      <MilestoneCard
                        milestone={pair.right}
                        isActive={isRightActive}
                        onFocusChange={(active) =>
                          setActiveMilestoneId(active ? pair.right.id : null)
                        }
                      />
                    </div>
                  </div>

                  {/* Desktop Downward Directional Turnaround Path between Rows */}
                  {pairIdx < visiblePairs.length - 1 && (
                    <div
                      aria-hidden
                      className="pointer-events-none hidden md:flex items-center justify-between px-6 py-1.5 text-xs text-muted-foreground/80"
                    >
                      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-white/30 to-sky-300/30" />
                      <div className="flex items-center gap-2 px-3 text-[0.75rem] font-medium text-sky-800">
                        <span className="italic">{pair.turnaroundNote}</span>
                        <CornerDownRight size={14} className="text-sky-600" />
                      </div>
                      <span className="h-[1.5px] w-12 bg-gradient-to-r from-sky-300/30 to-transparent" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Thoughtful Compact Destination & Closing Bridge */}
        <div className="mt-7 md:mt-9">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-300/60 bg-gradient-to-br from-cyan-50/65 via-white/40 to-indigo-50/50 p-5 sm:p-7 shadow-lg backdrop-blur-2xl transition-all duration-300">
            {/* Top specular highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-800">
                  <Sparkles size={14} className="text-cyan-600 shrink-0" />
                  <span>Next Destination · The Road Ahead</span>
                </div>
                <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  AI Product Design & Multimodal Interfaces
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-foreground/85">
                  Building at the frontier of generative AI, voice-first vernacular UX, and
                  accessibility. I focus on making complex technologies intuitive and dependable for
                  real people — through rigorous Figma systems, clickable prototypes, and
                  production React code.
                </p>
              </div>

              {/* Action Buttons to Existing Destinations */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-foreground/90 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Rocket size={14} />
                  <span>Explore Shipped Work</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/60 bg-white/60 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-all duration-200 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shadow-2xs"
                >
                  <Mail size={14} className="text-sky-600" />
                  <span>Let’s Connect</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Individual Milestone Card Component with Prioritized Visual Treatment */
function MilestoneCard({
  milestone,
  isActive,
  onFocusChange,
}: {
  milestone: Milestone;
  isActive: boolean;
  onFocusChange: (active: boolean) => void;
}) {
  const cfg = MILESTONE_CONFIGS[milestone.id] ?? {
    icon: Sparkles,
    chapter: "Stage",
    number: "00",
    iconBg: "bg-sky-500/15 border-sky-400/35",
    iconColor: "text-sky-700",
    categoryTag: milestone.tag,
    cardVariant: "standard" as const,
    tintClass: "bg-gradient-to-br from-sky-50/70 via-white/35 to-blue-50/45 border-sky-300/60 shadow-[0_6px_20px_-4px_rgba(14,165,233,0.1)]",
  };
  const Icon = cfg.icon;

  return (
    <article
      tabIndex={0}
      onMouseEnter={() => onFocusChange(true)}
      onMouseLeave={() => onFocusChange(false)}
      onFocus={() => onFocusChange(true)}
      onBlur={() => onFocusChange(false)}
      aria-label={`${milestone.title} (${milestone.period})`}
      className={`${cfg.tintClass} group relative flex h-full flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 backdrop-blur-xl ${
        isActive ? "scale-[1.01] -translate-y-1 shadow-md ring-1 ring-sky-300/50" : ""
      }`}
    >
      {/* Top subtle specular highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-5 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />

      <div>
        {/* Card Header: Stage Number, Category, Badges */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border backdrop-blur-sm ${cfg.iconBg} shadow-2xs`}
            >
              <Icon size={15} className={`${cfg.iconColor} shrink-0`} />
            </div>
            <span className="font-mono text-xs font-bold text-sky-800">{cfg.number}</span>
            <span className="text-xs text-muted-foreground font-medium">{milestone.period}</span>
          </div>

          {/* Badges / Emphasis */}
          <div className="flex items-center gap-1.5">
            {cfg.badge && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6875rem] font-semibold ${cfg.badge.style}`}
              >
                {cfg.number === "06" && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-500" />
                  </span>
                )}
                {cfg.badge.text}
              </span>
            )}
            <span className="text-[0.6875rem] font-medium text-foreground/60 hidden sm:inline">
              {cfg.categoryTag}
            </span>
          </div>
        </div>

        {/* Milestone Title */}
        <h3 className="mt-2.5 text-sm sm:text-base font-bold tracking-tight text-foreground flex items-center gap-1.5">
          <span>{milestone.title}</span>
          {cfg.cardVariant === "amber" && (
            <Award size={14} className="text-amber-600 shrink-0 inline" />
          )}
        </h3>

        {/* Milestone Narrative Summary */}
        <p className="mt-1 text-xs sm:text-[0.875rem] leading-relaxed text-foreground/85">
          {milestone.summary}
        </p>

        {/* Personal Note Annotation */}
        {cfg.personalNote && (
          <p className="mt-2 text-[0.75rem] text-sky-900/80 font-medium italic border-l-2 border-sky-400/40 pl-2">
            {cfg.personalNote}
          </p>
        )}
      </div>

      {/* Footer Area: Takeaway bullet chips, metrics tags & action links */}
      <div className="mt-3.5 space-y-2.5 border-t border-white/20 pt-2.5">
        {/* Highlighted metrics for high-impact cards */}
        {cfg.metrics && cfg.metrics.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {cfg.metrics.map((m, idx) => (
              <span
                key={idx}
                className={`rounded-md px-1.5 py-0.5 text-[0.6875rem] font-semibold ${
                  cfg.cardVariant === "amber"
                    ? "bg-amber-500/10 text-amber-900 border border-amber-300/40"
                    : "bg-emerald-500/10 text-emerald-900 border border-emerald-300/40"
                }`}
              >
                {m}
              </span>
            ))}
          </div>
        )}

        {/* Core Takeaways */}
        {milestone.points.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {milestone.points.map((pt, i) => (
              <span
                key={i}
                className="glass-journey-pill inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[0.7rem] font-medium text-foreground/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>{pt}</span>
              </span>
            ))}
          </div>
        )}

        {/* Action Link (if present) */}
        {milestone.link && (
          <div className="pt-0.5">
            <a
              href={milestone.link.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-900 shadow-2xs transition-all duration-200 hover:border-sky-400/70 hover:bg-sky-500/20 hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>{milestone.link.label}</span>
              <ArrowUpRight size={12} strokeWidth={2.5} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
