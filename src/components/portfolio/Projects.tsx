import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Github,
  ImagePlus,
  Mic,
  Users,
} from "lucide-react";
import { PROJECTS_DATA, type ProjectDetail } from "@/data/projectsData";
import { PROJECT_SCREENSHOTS } from "@/data/projectScreenshots";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Container } from "./Section";

const ACCESSGAP_STEPS = ["Audit", "Score", "Prioritize", "Fix", "Re-audit", "Prove"];

interface PastelGlassTheme {
  surface: string;
  accent: string;
  divider: string;
  stageBg: string;
  frameBorder: string;
  hoverShadow: string;
  diagramTile: string;
}

/**
 * Cohesive translucent liquid-glass pastel surface tokens.
 * Each project carries a subtle pastel tint while preserving the white & ice-blue ambient canvas.
 */
const PASTEL_GLASS: Record<string, PastelGlassTheme> = {
  "pathfinder-ai": {
    surface:
      "bg-[linear-gradient(145deg,rgba(245,242,255,0.88)_0%,rgba(235,230,255,0.74)_60%,rgba(227,223,254,0.82)_100%)] border-[#8876C8]/28 hover:border-[#8876C8]/50",
    accent: "text-[#53409E]",
    divider: "border-[#8876C8]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.96)_0%,rgba(240,235,255,0.82)_58%,rgba(228,221,254,0.9)_100%)]",
    frameBorder: "border-[#8876C8]/22",
    hoverShadow: "hover:shadow-[0_26px_54px_-22px_rgba(83,64,158,0.28)]",
    diagramTile: "bg-white/75 border-[#8876C8]/20",
  },
  "ai-college-query-chatbot": {
    surface:
      "bg-[linear-gradient(145deg,rgba(238,249,255,0.9)_0%,rgba(223,242,255,0.76)_58%,rgba(212,238,255,0.84)_100%)] border-[#4A93BF]/30 hover:border-[#4A93BF]/55",
    accent: "text-[#145E8C]",
    divider: "border-[#4A93BF]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.95)_0%,rgba(231,245,255,0.8)_60%,rgba(216,238,253,0.9)_100%)]",
    frameBorder: "border-[#4A93BF]/24",
    hoverShadow: "hover:shadow-[0_26px_56px_-22px_rgba(20,94,140,0.28)]",
    diagramTile: "bg-white/75 border-[#4A93BF]/20",
  },
  accessgap: {
    surface:
      "bg-[linear-gradient(145deg,rgba(237,250,244,0.9)_0%,rgba(223,246,235,0.76)_58%,rgba(212,242,229,0.84)_100%)] border-[#539D7B]/28 hover:border-[#539D7B]/52",
    accent: "text-[#1F6446]",
    divider: "border-[#539D7B]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.96)_0%,rgba(232,248,240,0.82)_60%,rgba(216,243,231,0.9)_100%)]",
    frameBorder: "border-[#539D7B]/22",
    hoverShadow: "hover:shadow-[0_24px_50px_-22px_rgba(31,100,70,0.25)]",
    diagramTile: "bg-white/75 border-[#539D7B]/20",
  },
  "udyog-mitra": {
    surface:
      "bg-[linear-gradient(145deg,rgba(255,244,238,0.92)_0%,rgba(255,235,226,0.78)_58%,rgba(254,227,214,0.86)_100%)] border-[#D6896A]/30 hover:border-[#D6896A]/55",
    accent: "text-[#9F492B]",
    divider: "border-[#D6896A]/22",
    stageBg:
      "bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.96)_0%,rgba(255,241,232,0.86)_58%,rgba(251,226,210,0.92)_100%)]",
    frameBorder: "border-[#D6896A]/24",
    hoverShadow: "hover:shadow-[0_24px_50px_-22px_rgba(159,73,43,0.24)]",
    diagramTile: "bg-white/75 border-[#D6896A]/20",
  },
  "mood-money": {
    surface:
      "bg-[linear-gradient(145deg,rgba(255,242,247,0.9)_0%,rgba(254,231,240,0.76)_58%,rgba(252,223,235,0.84)_100%)] border-[#D37F9F]/28 hover:border-[#D37F9F]/52",
    accent: "text-[#96365E]",
    divider: "border-[#D37F9F]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.95)_0%,rgba(255,239,245,0.82)_60%,rgba(251,226,236,0.88)_100%)]",
    frameBorder: "border-[#D37F9F]/22",
    hoverShadow: "hover:shadow-[0_22px_48px_-20px_rgba(150,54,94,0.24)]",
    diagramTile: "bg-white/75 border-[#D37F9F]/20",
  },
  "your-life-in-rec": {
    surface:
      "bg-[linear-gradient(145deg,rgba(252,248,238,0.92)_0%,rgba(248,241,222,0.78)_58%,rgba(245,236,211,0.86)_100%)] border-[#C3A352]/32 hover:border-[#C3A352]/56",
    accent: "text-[#755914]",
    divider: "border-[#C3A352]/24",
    stageBg:
      "bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.95)_0%,rgba(251,246,231,0.84)_60%,rgba(244,235,210,0.9)_100%)]",
    frameBorder: "border-[#C3A352]/24",
    hoverShadow: "hover:shadow-[0_24px_50px_-22px_rgba(117,89,20,0.23)]",
    diagramTile: "bg-white/75 border-[#C3A352]/22",
  },
  "first-week": {
    surface:
      "bg-[linear-gradient(145deg,rgba(242,245,255,0.9)_0%,rgba(231,236,252,0.76)_58%,rgba(222,229,250,0.84)_100%)] border-[#788CC0]/28 hover:border-[#788CC0]/52",
    accent: "text-[#354C88]",
    divider: "border-[#788CC0]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.95)_0%,rgba(239,242,253,0.82)_60%,rgba(225,232,251,0.9)_100%)]",
    frameBorder: "border-[#788CC0]/22",
    hoverShadow: "hover:shadow-[0_24px_50px_-22px_rgba(53,76,136,0.24)]",
    diagramTile: "bg-white/75 border-[#788CC0]/20",
  },
  stumate: {
    surface:
      "bg-[linear-gradient(145deg,rgba(238,243,253,0.9)_0%,rgba(226,234,251,0.76)_58%,rgba(218,228,249,0.84)_100%)] border-[#697CB6]/30 hover:border-[#697CB6]/54",
    accent: "text-[#2E427E]",
    divider: "border-[#697CB6]/20",
    stageBg:
      "bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.96)_0%,rgba(234,240,252,0.84)_60%,rgba(221,230,250,0.92)_100%)]",
    frameBorder: "border-[#697CB6]/24",
    hoverShadow: "hover:shadow-[0_22px_48px_-20px_rgba(46,66,126,0.24)]",
    diagramTile: "bg-white/82 border-[#697CB6]/22",
  },
};

const GLASS_CARD_BASE =
  "relative backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_14px_34px_-22px_rgba(15,35,66,0.18)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1";

function getProjectStatus(p: ProjectDetail): "Live" | "Prototype" | "Concept" {
  if (p.isLive) return "Live";
  if (p.isStartupExperience) return "Prototype";
  return "Concept";
}

function getHostname(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/** Quiet, unboxed editorial metadata line (zero pill clutter) */
function ProjectMetaLine({
  p,
  indexLabel,
  accentClass,
}: {
  p: ProjectDetail;
  indexLabel: string;
  accentClass: string;
}) {
  const status = getProjectStatus(p);
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-medium leading-snug text-[#465A73]">
      <span className={`font-mono font-semibold tabular-nums ${accentClass}`}>
        {indexLabel}
      </span>
      <span aria-hidden className="text-slate-400/90">
        ·
      </span>
      <span className={`font-semibold ${accentClass}`}>{status}</span>
      <span aria-hidden className="text-slate-400/90">
        ·
      </span>
      <span>{p.category}</span>
    </div>
  );
}

/** Consistent single-line CTA hierarchy across every project card and modal */
function ProjectActions({
  p,
  onCase,
  compact = false,
  alignRight = false,
}: {
  p: ProjectDetail;
  onCase?: () => void;
  compact?: boolean;
  alignRight?: boolean;
}) {
  const sizeClass = compact
    ? "min-h-[40px] px-4 py-2 text-[0.8125rem]"
    : "min-h-[42px] px-5 py-2.5 text-[0.84rem]";

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${
        alignRight ? "lg:justify-end" : ""
      }`}
    >
      {p.liveDemoUrl && (
        <a
          href={p.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`group/cta inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0C2340] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_22px_-12px_rgba(12,35,64,0.6)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#173862] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2340]/40 focus-visible:ring-offset-2 ${sizeClass}`}
        >
          <span>Live Demo</span>
          <ArrowUpRight
            size={compact ? 14 : 15}
            className="shrink-0 transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
          />
        </a>
      )}

      {p.hasCaseStudy && onCase && (
        <button
          type="button"
          onClick={onCase}
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0C2340]/16 bg-white/88 font-semibold text-[#0C2340] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#0C2340]/34 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2340]/30 focus-visible:ring-offset-2 ${sizeClass}`}
        >
          <BookOpen size={compact ? 13 : 14} className="shrink-0 opacity-75" />
          <span>Case Study</span>
        </button>
      )}

      {p.githubUrl && (
        <a
          href={p.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${p.title} repository on GitHub`}
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300/80 bg-white/65 font-medium text-[#1E293B] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${sizeClass}`}
        >
          <Github size={compact ? 13 : 14} className="shrink-0" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}

/**
 * Clean minimal browser frame for genuine desktop screenshots.
 * Renders images at their exact natural aspect ratio with zero cropping.
 */
function BrowserShowcaseFrame({
  src,
  alt,
  url,
  aspectClass,
  borderClass,
  onClick,
  elevated = false,
}: {
  src: string;
  alt: string;
  url?: string;
  aspectClass: string;
  borderClass: string;
  onClick: () => void;
  elevated?: boolean;
}) {
  const host = getHostname(url);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Open case study for ${alt}`}
      className={`cursor-pointer overflow-hidden rounded-[1.15rem] border bg-white/95 transition-shadow duration-200 ${borderClass} ${
        elevated
          ? "shadow-[0_22px_50px_-24px_rgba(15,35,66,0.28)] group-hover:shadow-[0_26px_58px_-22px_rgba(15,35,66,0.34)]"
          : "shadow-[0_14px_34px_-18px_rgba(15,35,66,0.22)] group-hover:shadow-[0_18px_40px_-18px_rgba(15,35,66,0.28)]"
      }`}
    >
      {/* Subtle window header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 bg-white/95 px-3.5 py-2">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-slate-300/90" />
          <span className="h-2 w-2 rounded-full bg-slate-300/90" />
          <span className="h-2 w-2 rounded-full bg-slate-300/90" />
        </div>
        {host && (
          <span className="truncate font-mono text-[10.5px] text-slate-500">
            {host}
          </span>
        )}
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open live site ${host ?? ""}`}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10.5px] font-semibold text-[#145E8C] transition-colors hover:text-[#0C2340]"
          >
            <span>Open</span>
            <ExternalLink size={10} />
          </a>
        ) : (
          <span className="w-6 shrink-0" aria-hidden />
        )}
      </div>

      <div className="overflow-hidden bg-white">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`${aspectClass} w-full object-contain object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]`}
        />
      </div>
    </div>
  );
}

/**
 * Framed portrait stage specifically crafted for genuine mobile-first app screenshots
 * (like Udyog Mitra's 540×867 voice UI) so height matches adjacent desktop previews naturally.
 */
function PortraitMobileStage({
  src,
  alt,
  url,
  theme,
  onClick,
  heightClass = "h-[280px] sm:h-[316px]",
}: {
  src: string;
  alt: string;
  url?: string;
  theme: PastelGlassTheme;
  onClick: () => void;
  heightClass?: string;
}) {
  const host = getHostname(url);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Open case study for ${alt}`}
      className={`flex cursor-pointer flex-col overflow-hidden rounded-[1.15rem] border shadow-[0_14px_34px_-18px_rgba(124,45,18,0.22)] transition-shadow duration-200 group-hover:shadow-[0_20px_44px_-18px_rgba(124,45,18,0.28)] ${theme.frameBorder} ${theme.stageBg}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-orange-950/8 bg-white/75 px-3.5 py-2 backdrop-blur-xs">
        <span className="truncate font-mono text-[10.5px] text-[#7A5243]">
          {host ?? "Mobile Web App"}
        </span>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10.5px] font-semibold text-[#9F492B] transition-colors hover:text-[#0C2340]"
          >
            <span>Open</span>
            <ExternalLink size={10} />
          </a>
        )}
      </div>

      <div className={`flex ${heightClass} w-full items-center justify-center p-4 sm:p-5`}>
        <div className="h-full overflow-hidden rounded-[1rem] border border-orange-950/12 bg-white shadow-[0_16px_34px_-12px_rgba(124,45,18,0.3)]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </div>
  );
}

/** Real StuMate 3-step onboarding redesign architecture diagram (never a fake UI screenshot) */
function StuMateOnboardingDiagram({
  theme,
  onClick,
}: {
  theme: PastelGlassTheme;
  onClick?: () => void;
}) {
  const inner = (
    <div
      aria-label="StuMate 3-step onboarding flow diagram"
      className={`flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[1.15rem] border p-5 shadow-[0_14px_34px_-20px_rgba(46,66,126,0.22)] ${theme.frameBorder} ${theme.stageBg}`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#2E427E]">
        <span className="inline-flex items-center gap-1.5">
          <Users size={13} aria-hidden />
          <span>Onboarding flow redesign</span>
        </span>
        <span className="font-mono text-[11px] tabular-nums text-[#4A5E8A]">
          7 → 3 steps
        </span>
      </div>

      <div className="my-5 space-y-2.5">
        {[
          { step: "01", label: "Course & Year", note: "Academic context" },
          { step: "02", label: "Core Skills", note: "Tag-based matching" },
          { step: "03", label: "Availability", note: "Ready to collaborate" },
        ].map((item) => (
          <div
            key={item.step}
            className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-transform duration-200 group-hover:translate-x-0.5 ${theme.diagramTile}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#2E427E]">
                {item.step}
              </span>
              <span className="truncate text-[0.84rem] font-semibold text-[#0C2340]">
                {item.label}
              </span>
            </div>
            <span className="hidden shrink-0 text-[11px] text-[#52658A] sm:inline">
              {item.note}
            </span>
          </div>
        ))}
      </div>

      <p className="border-t border-[#697CB6]/18 pt-3 text-[11.5px] font-medium text-[#465A73]">
        Figma Design Tokens · Developer-ready handoff
      </p>
    </div>
  );

  if (!onClick) return inner;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="h-full cursor-pointer"
    >
      {inner}
    </div>
  );
}

/**
 * ACT 1A — Featured 01: PathFinder AI (Type-led asymmetric spread with poised blueprint card).
 * If a real desktop screenshot is later added in projectScreenshots.ts, it upgrades automatically.
 */
function FeaturedPathfinderBand({
  p,
  onCase,
}: {
  p: ProjectDetail;
  onCase: () => void;
}) {
  const theme = PASTEL_GLASS[p.id];
  const shot = PROJECT_SCREENSHOTS[p.id];

  return (
    <article
      className={`group overflow-hidden rounded-[2rem] border p-5 sm:p-8 lg:p-10 ${GLASS_CARD_BASE} ${theme.surface} ${theme.hoverShadow}`}
    >
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial headline, narrative & focus areas */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <ProjectMetaLine p={p} indexLabel="01" accentClass={theme.accent} />

            <h3 className="mt-3.5 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.032em] text-[#0C2340] sm:text-4xl lg:text-[2.85rem]">
              {p.title}
            </h3>

            <p className="mt-4 max-w-[60ch] text-[0.95rem] leading-relaxed text-[#293D57] sm:text-[1.02rem]">
              {p.description}
            </p>

            {p.highlights && (
              <div className={`mt-6 border-t pt-5 ${theme.divider}`}>
                <p className="text-[11.5px] font-semibold text-[#53409E]">
                  Focus areas
                </p>
                <p className="mt-1.5 text-[0.9rem] font-medium leading-relaxed text-[#1E293B]">
                  {p.highlights.join(" · ")}
                </p>
              </div>
            )}
          </div>

          <div className={`mt-7 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between ${theme.divider}`}>
            <p className="max-w-sm text-[12.5px] leading-snug text-[#465A73]">
              <span className="font-semibold text-[#0C2340]">Role: </span>
              {p.contribution}
            </p>
            <ProjectActions p={p} onCase={onCase} />
          </div>
        </div>

        {/* Right: Genuine screenshot if present, otherwise poised compact blueprint artifact */}
        <div className="flex flex-col lg:col-span-5">
          {shot?.desktop ? (
            <BrowserShowcaseFrame
              src={shot.desktop}
              alt={`Screenshot of ${p.title}`}
              url={p.liveDemoUrl}
              aspectClass={shot.desktopAspectClass}
              borderClass={theme.frameBorder}
              onClick={onCase}
              elevated
            />
          ) : (
            <div
              role="button"
              tabIndex={0}
              onClick={onCase}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onCase();
                }
              }}
              aria-label={`Inspect ${p.title} overview`}
              className={`flex h-full min-h-[248px] cursor-pointer flex-col justify-between rounded-[1.25rem] border p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_34px_-20px_rgba(83,64,158,0.22)] ${theme.frameBorder} ${theme.stageBg}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8876C8]/25 bg-white/90 text-[#53409E] shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <Compass size={22} strokeWidth={1.8} />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#53409E]">
                  <Mic size={13} aria-hidden />
                  <span>Voice-first concept</span>
                </span>
              </div>

              <div className="my-5">
                <p className="font-editorial text-[1.6rem] leading-tight text-[#0C2340]">
                  Guided career discovery through conversation.
                </p>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#465A73]">
                  Designed to help students explore career paths and make informed decisions without overwhelming forms.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#8876C8]/18 pt-3.5 text-[11.5px] text-[#5B6784]">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <ImagePlus size={12} className="shrink-0 opacity-75" aria-hidden />
                  <span className="truncate font-mono text-[10.5px]">
                    {shot?.expectedAssetHint ?? "Screenshot slot"}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-[#53409E] transition-transform duration-200 group-hover:translate-x-0.5">
                  Overview →
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * ACT 1B — Featured 02: AI College Query Chatbot (Panoramic screenshot-first showcase).
 * Gives the ultra-wide 1902×912 Arobix screenshot the full width of the container — zero empty void!
 */
function FeaturedChatbotPanorama({
  p,
  onCase,
}: {
  p: ProjectDetail;
  onCase: () => void;
}) {
  const theme = PASTEL_GLASS[p.id];
  const shot = PROJECT_SCREENSHOTS[p.id];

  return (
    <article
      className={`group overflow-hidden rounded-[2rem] border p-4 sm:p-6 lg:p-8 ${GLASS_CARD_BASE} ${theme.surface} ${theme.hoverShadow}`}
    >
      {/* Full-width unobstructed panoramic browser stage */}
      {shot?.desktop ? (
        <BrowserShowcaseFrame
          src={shot.desktop}
          alt={`Screenshot of ${p.title}`}
          url={p.liveDemoUrl}
          aspectClass={shot.desktopAspectClass}
          borderClass={theme.frameBorder}
          onClick={onCase}
          elevated
        />
      ) : null}

      {/* Clean 3-zone editorial caption bar */}
      <div
        className={`mt-6 grid grid-cols-1 gap-6 border-t pt-6 lg:mt-7 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-7 ${theme.divider}`}
      >
        <div className="lg:col-span-5">
          <ProjectMetaLine p={p} indexLabel="02" accentClass={theme.accent} />
          <h3 className="mt-2.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0C2340] sm:text-3xl lg:text-[2.15rem]">
            {p.title}
          </h3>
          <p className="mt-2.5 max-w-[54ch] text-[0.93rem] leading-relaxed text-[#293D57]">
            {p.description}
          </p>
        </div>

        <div className="space-y-2.5 lg:col-span-4">
          {p.highlights && (
            <p className="text-[0.84rem] leading-relaxed text-[#1E334D]">
              <span className="font-semibold text-[#145E8C]">Focus: </span>
              {p.highlights.join(" · ")}
            </p>
          )}
          <p className="text-[12.5px] leading-relaxed text-[#465A73]">
            <span className="font-semibold text-[#0C2340]">Contribution: </span>
            {p.contribution}
          </p>
        </div>

        <div className="lg:col-span-3">
          <ProjectActions p={p} onCase={onCase} alignRight />
        </div>
      </div>
    </article>
  );
}

/**
 * Gallery Card — Standard & Wide showcase variants sharing exact nested radius & baseline math.
 * Used across the 7:5, 5:7, and 7:5 asymmetric pairings so every row has aligned bottom actions.
 */
function EditorialGalleryCard({
  p,
  indexLabel,
  spanClass,
  mediaVariant = "desktop",
  captionSplit = false,
  extra,
  onCase,
}: {
  p: ProjectDetail;
  indexLabel: string;
  spanClass: string;
  mediaVariant?: "desktop" | "portrait" | "diagram";
  captionSplit?: boolean;
  extra?: ReactNode;
  onCase: () => void;
}) {
  const theme = PASTEL_GLASS[p.id] ?? PASTEL_GLASS["first-week"];
  const shot = PROJECT_SCREENSHOTS[p.id];

  return (
    <article
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.85rem] border p-4 sm:p-6 ${GLASS_CARD_BASE} ${theme.surface} ${theme.hoverShadow} ${spanClass}`}
    >
      {/* Visual Stage */}
      <div className="shrink-0">
        {mediaVariant === "diagram" && !shot?.desktop ? (
          <StuMateOnboardingDiagram theme={theme} onClick={onCase} />
        ) : mediaVariant === "portrait" && shot?.desktop ? (
          <PortraitMobileStage
            src={shot.desktop}
            alt={`Screenshot of ${p.title}`}
            url={p.liveDemoUrl}
            theme={theme}
            onClick={onCase}
          />
        ) : (
          shot?.desktop && (
            <BrowserShowcaseFrame
              src={shot.desktop}
              alt={`Screenshot of ${p.title}`}
              url={p.liveDemoUrl}
              aspectClass={shot.desktopAspectClass}
              borderClass={theme.frameBorder}
              onClick={onCase}
            />
          )
        )}
      </div>

      {/* Content & Baseline-Anchored Actions */}
      {captionSplit ? (
        <div
          className={`mt-5 flex flex-1 flex-col justify-between gap-5 border-t pt-5 md:flex-row md:items-end md:gap-6 ${theme.divider}`}
        >
          <div className="min-w-0 max-w-xl">
            <ProjectMetaLine p={p} indexLabel={indexLabel} accentClass={theme.accent} />
            <h3 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.028em] text-[#0C2340] sm:text-[1.7rem]">
              {p.title}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#293D57]">
              {p.description}
            </p>
            {extra}
            <p className="mt-2.5 text-[12px] text-[#465A73]">
              <span className="font-semibold text-[#0C2340]">{p.role}</span>
              <span aria-hidden className="mx-1.5 text-slate-400">
                ·
              </span>
              <span>{p.tools.slice(0, 4).join(" · ")}</span>
            </p>
          </div>
          <div className="shrink-0">
            <ProjectActions p={p} onCase={onCase} compact alignRight />
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-1 flex-col justify-between">
          <div>
            <ProjectMetaLine p={p} indexLabel={indexLabel} accentClass={theme.accent} />
            <h3 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.026em] text-[#0C2340]">
              {p.title}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#293D57]">
              {p.description}
            </p>
            {extra}
          </div>

          <div className={`mt-5 space-y-4 border-t pt-4 ${theme.divider}`}>
            <p className="text-[12px] leading-snug text-[#465A73]">
              <span className="font-semibold text-[#0C2340]">{p.role}</span>
              <span aria-hidden className="mx-1.5 text-slate-400">
                ·
              </span>
              <span>{p.tools.slice(0, 3).join(" · ")}</span>
            </p>
            <ProjectActions p={p} onCase={onCase} compact />
          </div>
        </div>
      )}
    </article>
  );
}

function CaseStudyRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-1.5 border-t border-slate-200/80 py-5 md:grid-cols-[11rem_1fr] md:gap-8">
      <h4 className="text-[12px] font-semibold text-[#475569]">{label}</h4>
      <div className="min-w-0 break-words text-[0.9375rem] leading-relaxed text-[#1E293B]">
        {children}
      </div>
    </section>
  );
}

export function Projects() {
  const [active, setActive] = useState<ProjectDetail | null>(null);
  const [filter, setFilter] = useState<"all" | "featured" | "gallery">("all");

  const pathfinder = PROJECTS_DATA.find((p) => p.id === "pathfinder-ai");
  const chatbot = PROJECTS_DATA.find((p) => p.id === "ai-college-query-chatbot");
  const accessgap = PROJECTS_DATA.find((p) => p.id === "accessgap");
  const udyog = PROJECTS_DATA.find((p) => p.id === "udyog-mitra");
  const moodMoney = PROJECTS_DATA.find((p) => p.id === "mood-money");
  const receipts = PROJECTS_DATA.find((p) => p.id === "your-life-in-rec");
  const firstWeek = PROJECTS_DATA.find((p) => p.id === "first-week");
  const stuMate = PROJECTS_DATA.find((p) => p.id === "stumate");

  const featuredCount = [pathfinder, chatbot].filter(Boolean).length;
  const galleryCount = [
    accessgap,
    udyog,
    moodMoney,
    receipts,
    firstWeek,
    stuMate,
  ].filter(Boolean).length;

  const activeTheme = active ? PASTEL_GLASS[active.id] : undefined;
  const activeShot = active ? PROJECT_SCREENSHOTS[active.id] : undefined;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative py-12 sm:py-16 md:py-20"
    >
      <Container>
        {/* Editorial Section Header */}
        <header className="flex flex-col gap-6 border-b border-sky-300/35 pb-7 md:flex-row md:items-end md:justify-between md:pb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.06em] text-[#145E8C]">
              <span aria-hidden className="h-[1.5px] w-6 rounded-full bg-[#145E8C]/70" />
              <span>Selected Work · 2025–2026</span>
            </p>
            <h2
              id="work-title"
              className="mt-2.5 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-[#0C2340] sm:text-5xl md:text-[3.35rem]"
            >
              Ideas into{" "}
              <span className="font-editorial font-normal text-[#145E8C]">
                experiences.
              </span>
            </h2>
            <p className="mt-3 max-w-[54ch] text-[0.95rem] leading-relaxed text-[#334E6E] sm:text-[1.02rem]">
              A curated collection of digital products, AI experiments, and interfaces I’ve designed and built.
            </p>
          </div>

          {/* Interactive liquid-glass segmented filter bar */}
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-sky-300/45 bg-white/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_20px_-12px_rgba(12,35,64,0.2)] backdrop-blur-md"
          >
            {[
              { id: "all" as const, label: `All (${PROJECTS_DATA.length})` },
              { id: "featured" as const, label: `Featured (${featuredCount})` },
              { id: "gallery" as const, label: `Archive (${galleryCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 sm:min-h-[34px] ${
                  filter === tab.id
                    ? "bg-[#0C2340] text-white shadow-xs"
                    : "text-[#2C4565] hover:bg-sky-50 hover:text-[#0C2340]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* ================= ACT 1: FEATURED SHOWCASE (Type-Led + Panoramic) ================= */}
        {(filter === "all" || filter === "featured") && (
          <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-7">
            {pathfinder && (
              <FeaturedPathfinderBand
                p={pathfinder}
                onCase={() => setActive(pathfinder)}
              />
            )}
            {chatbot && (
              <FeaturedChatbotPanorama
                p={chatbot}
                onCase={() => setActive(chatbot)}
              />
            )}
          </div>
        )}

        {/* ================= ACT 2–4: CURATED ASYMMETRIC GALLERY ================= */}
        {(filter === "all" || filter === "gallery") && (
          <div className={filter === "all" ? "mt-14 sm:mt-16" : "mt-8 sm:mt-10"}>
            {filter === "all" && (
              <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.06em] text-[#145E8C]">
                    Product Archive
                  </p>
                  <h3 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[#0C2340] sm:text-3xl">
                    Shipped apps &amp;{" "}
                    <span className="font-editorial font-normal text-[#145E8C]">
                      design sprints
                    </span>
                  </h3>
                </div>
                <p className="text-[12.5px] font-medium text-[#465A73]">
                  <span className="tabular-nums">{galleryCount}</span> projects · Select any preview to read the case study
                </p>
              </div>
            )}

            <div className="space-y-6">
              {/* Row 1 — 7 : 5 Asymmetric Spread (Wide Desktop Web App × Portrait Mobile Voice App) */}
              {(accessgap || udyog) && (
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                  {accessgap && (
                    <EditorialGalleryCard
                      p={accessgap}
                      indexLabel="03"
                      spanClass="lg:col-span-7"
                      mediaVariant="desktop"
                      extra={
                        <p className="mt-3 text-[12px] font-semibold leading-relaxed text-[#1F6446]">
                          {ACCESSGAP_STEPS.join(" → ")}
                        </p>
                      }
                      onCase={() => setActive(accessgap)}
                    />
                  )}
                  {udyog && (
                    <EditorialGalleryCard
                      p={udyog}
                      indexLabel="04"
                      spanClass="lg:col-span-5"
                      mediaVariant="portrait"
                      extra={
                        udyog.quote ? (
                          <blockquote className="font-editorial mt-3 text-[0.95rem] leading-snug text-[#8C3D22]">
                            {udyog.quote}
                          </blockquote>
                        ) : null
                      }
                      onCase={() => setActive(udyog)}
                    />
                  )}
                </div>
              )}

              {/* Row 2 — 5 : 7 Mirrored Spread (Compact Vertical Card × Generous Full-Width Desktop Showcase) */}
              {(moodMoney || receipts) && (
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                  {moodMoney && (
                    <EditorialGalleryCard
                      p={moodMoney}
                      indexLabel="05"
                      spanClass="lg:col-span-5"
                      mediaVariant="desktop"
                      extra={
                        moodMoney.genZPunchline ? (
                          <p className="font-editorial mt-2.5 text-[0.94rem] text-[#96365E]">
                            “{moodMoney.genZPunchline}”
                          </p>
                        ) : null
                      }
                      onCase={() => setActive(moodMoney)}
                    />
                  )}
                  {receipts && (
                    <EditorialGalleryCard
                      p={receipts}
                      indexLabel="06"
                      spanClass="lg:col-span-7"
                      mediaVariant="desktop"
                      captionSplit
                      extra={
                        receipts.genZPunchline ? (
                          <p className="font-editorial mt-2 text-[0.94rem] text-[#755914]">
                            “{receipts.genZPunchline}”
                          </p>
                        ) : null
                      }
                      onCase={() => setActive(receipts)}
                    />
                  )}
                </div>
              )}

              {/* Row 3 — 7 : 5 Finale (Live Desktop App × Real Onboarding Architecture Diagram) */}
              {(firstWeek || stuMate) && (
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                  {firstWeek && (
                    <EditorialGalleryCard
                      p={firstWeek}
                      indexLabel="07"
                      spanClass="lg:col-span-7"
                      mediaVariant="desktop"
                      captionSplit
                      extra={
                        firstWeek.genZPunchline ? (
                          <p className="font-editorial mt-2 text-[0.94rem] text-[#354C88]">
                            “{firstWeek.genZPunchline}”
                          </p>
                        ) : null
                      }
                      onCase={() => setActive(firstWeek)}
                    />
                  )}
                  {stuMate && (
                    <EditorialGalleryCard
                      p={stuMate}
                      indexLabel="08"
                      spanClass="lg:col-span-5"
                      mediaVariant="diagram"
                      onCase={() => setActive(stuMate)}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </Container>

      {/* Editorial Case Study Modal (verified project data & real screenshots only) */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1rem)] max-w-4xl gap-0 overflow-y-auto rounded-[1.75rem] border border-slate-200/90 bg-white p-0 shadow-2xl sm:w-[calc(100%-2rem)] sm:max-w-4xl">
          {active && (
            <div>
              <div
                className={`p-5 pr-14 sm:p-8 sm:pr-16 md:p-10 md:pr-16 ${
                  activeTheme?.surface ?? "bg-slate-50"
                }`}
              >
                <DialogHeader className="space-y-0 text-left">
                  <p
                    className={`text-[12px] font-semibold ${
                      activeTheme?.accent ?? "text-[#475569]"
                    }`}
                  >
                    {getProjectStatus(active)} · {active.category}
                  </p>
                  <DialogTitle className="mt-2 break-words text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0C2340] sm:text-3xl md:text-4xl">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-[#293D57] sm:text-base">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-900/10 pt-4 text-sm text-[#334155]">
                  <p>
                    <span className="font-semibold text-[#0C2340]">Role: </span>
                    {active.role}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0C2340]">Timeline: </span>
                    {active.timeline}
                  </p>
                </div>

                <div className="mt-6">
                  <ProjectActions p={active} />
                </div>
              </div>

              {/* Genuine Screenshot / Diagram Section */}
              <div className="px-5 pt-6 sm:px-8 md:px-10">
                {activeShot?.desktop ? (
                  activeShot.isPortraitStage ? (
                    <div
                      className={`overflow-hidden rounded-2xl border p-5 sm:p-7 ${
                        activeTheme?.frameBorder ?? "border-slate-200"
                      } ${activeTheme?.stageBg ?? "bg-slate-50"}`}
                    >
                      <div className="mx-auto w-fit overflow-hidden rounded-[1.15rem] border border-orange-950/12 bg-white shadow-[0_18px_40px_-14px_rgba(124,45,18,0.28)]">
                        <img
                          src={activeShot.desktop}
                          alt={`Genuine mobile interface screenshot of ${active.title}`}
                          referrerPolicy="no-referrer"
                          className="max-h-[460px] w-auto object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-200/70 bg-slate-50 px-3.5 py-2 font-mono text-[10.5px] text-slate-500">
                        <span>{getHostname(active.liveDemoUrl) ?? "Desktop interface"}</span>
                        {active.liveDemoUrl && (
                          <a
                            href={active.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-sans font-semibold text-[#145E8C] hover:text-[#0C2340]"
                          >
                            Open live <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                      <img
                        src={activeShot.desktop}
                        alt={`Genuine interface screenshot of ${active.title}`}
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  )
                ) : active.id === "stumate" && activeTheme ? (
                  <StuMateOnboardingDiagram theme={activeTheme} />
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center">
                    <ImagePlus size={24} className="text-slate-400" aria-hidden />
                    <p className="mt-2.5 text-sm font-semibold text-[#0C2340]">
                      Genuine screenshot slot
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#475569]">
                      Add a real screenshot at{" "}
                      <span className="font-mono text-[#0C2340]">
                        {activeShot?.expectedAssetHint}
                      </span>{" "}
                      and wire it in <span className="font-mono">projectScreenshots.ts</span>.
                    </p>
                  </div>
                )}
              </div>

              <div className="px-5 pb-8 pt-6 sm:px-8 sm:pb-10 md:px-10">
                <CaseStudyRow label="Overview">{active.description}</CaseStudyRow>
                <CaseStudyRow label="Problem statement">
                  {active.problemAndIdea.problem}
                </CaseStudyRow>
                <CaseStudyRow label="Target users">
                  {active.problemAndIdea.targetUser}
                </CaseStudyRow>
                <CaseStudyRow label="My role">{active.contribution}</CaseStudyRow>

                <CaseStudyRow label="Design approach">
                  <p>{active.processAndImplementation.approach}</p>
                  {active.processAndImplementation.steps.length > 0 && (
                    <ol className="mt-4 space-y-3">
                      {active.processAndImplementation.steps.map((s) => (
                        <li
                          key={s.number}
                          className="grid grid-cols-[2rem_1fr] gap-2 border-t border-slate-100 pt-3 first:border-t-0 first:pt-0"
                        >
                          <span className="font-mono text-xs font-bold tabular-nums text-[#145E8C]">
                            {s.number}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0C2340]">{s.title}</p>
                            <p className="mt-0.5 text-sm text-[#475569]">{s.summary}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </CaseStudyRow>

                <CaseStudyRow label="Key features">
                  {active.highlights && active.highlights.length > 0 ? (
                    <p className="font-medium text-[#0C2340]">
                      {active.highlights.join(" · ")}
                    </p>
                  ) : active.visualHighlights.length > 0 ? (
                    <ul className="space-y-2.5">
                      {active.visualHighlights.map((h) => (
                        <li key={h.title}>
                          <p className="font-semibold text-[#0C2340]">{h.title}</p>
                          <p className="text-sm text-[#475569]">{h.caption}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#475569]">To be added.</p>
                  )}
                </CaseStudyRow>

                <CaseStudyRow label="Tools & technologies">
                  <p className="font-medium text-[#0C2340]">
                    {active.tools.join(" · ")}
                  </p>
                </CaseStudyRow>

                <CaseStudyRow label="Outcome & learnings">
                  {active.hackathonNote ||
                  active.statusNote ||
                  active.processAndImplementation.takeaway ? (
                    <div className="space-y-2">
                      {active.hackathonNote && (
                        <p className="font-medium text-[#0C2340]">{active.hackathonNote}</p>
                      )}
                      {active.statusNote && (
                        <p className="text-sm text-[#475569]">{active.statusNote}</p>
                      )}
                      {active.processAndImplementation.takeaway && (
                        <p className="font-editorial text-[0.98rem] text-[#1E3A5F]">
                          “{active.processAndImplementation.takeaway}”
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="italic text-[#64748B]">
                      To be added — outcomes, metrics, and key learnings can be inserted here once finalized.
                    </p>
                  )}
                </CaseStudyRow>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
