import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Github,
  ImagePlus,
  MessageSquareText,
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

const PASTEL_SURFACES: Record<
  string,
  {
    bg: string;
    border: string;
    accent: string;
    accentBg: string;
    hoverShadow: string;
    divider: string;
  }
> = {
  "pathfinder-ai": {
    bg: "bg-[#F1EEFF]",
    border: "border-[#8876C8]/25 hover:border-[#8876C8]/45",
    accent: "text-[#5B47A6]",
    accentBg: "bg-[#8876C8]/12 text-[#4C3A91]",
    hoverShadow: "hover:shadow-[0_24px_56px_-22px_rgba(91,71,166,0.28)]",
    divider: "border-[#8876C8]/18",
  },
  "ai-college-query-chatbot": {
    bg: "bg-[#EAF6FF]",
    border: "border-[#559CC8]/28 hover:border-[#559CC8]/50",
    accent: "text-[#1E6A99]",
    accentBg: "bg-[#559CC8]/14 text-[#16537A]",
    hoverShadow: "hover:shadow-[0_24px_56px_-22px_rgba(30,106,153,0.28)]",
    divider: "border-[#559CC8]/18",
  },
  accessgap: {
    bg: "bg-[#EAF8F1]",
    border: "border-[#5DA583]/28 hover:border-[#5DA583]/50",
    accent: "text-[#256D4E]",
    accentBg: "bg-[#5DA583]/14 text-[#1C553D]",
    hoverShadow: "hover:shadow-[0_22px_50px_-22px_rgba(37,109,78,0.24)]",
    divider: "border-[#5DA583]/18",
  },
  "udyog-mitra": {
    bg: "bg-[#FFF1EB]",
    border: "border-[#D98E70]/28 hover:border-[#D98E70]/50",
    accent: "text-[#A85032]",
    accentBg: "bg-[#D98E70]/16 text-[#8C3D22]",
    hoverShadow: "hover:shadow-[0_22px_50px_-22px_rgba(168,80,50,0.24)]",
    divider: "border-[#D98E70]/18",
  },
  "mood-money": {
    bg: "bg-[#FFF0F5]",
    border: "border-[#D684A4]/28 hover:border-[#D684A4]/50",
    accent: "text-[#9E3C66]",
    accentBg: "bg-[#D684A4]/16 text-[#822B50]",
    hoverShadow: "hover:shadow-[0_20px_46px_-20px_rgba(158,60,102,0.24)]",
    divider: "border-[#D684A4]/18",
  },
  "your-life-in-rec": {
    bg: "bg-[#FAF6EB]",
    border: "border-[#C7A95A]/30 hover:border-[#C7A95A]/52",
    accent: "text-[#7A5E1A]",
    accentBg: "bg-[#C7A95A]/18 text-[#5F4710]",
    hoverShadow: "hover:shadow-[0_20px_46px_-20px_rgba(122,94,26,0.22)]",
    divider: "border-[#C7A95A]/20",
  },
  "first-week": {
    bg: "bg-[#F3F5FC]",
    border: "border-[#7E92C4]/28 hover:border-[#7E92C4]/48",
    accent: "text-[#3A518C]",
    accentBg: "bg-[#7E92C4]/16 text-[#2D4073]",
    hoverShadow: "hover:shadow-[0_20px_46px_-20px_rgba(58,81,140,0.22)]",
    divider: "border-[#7E92C4]/18",
  },
  stumate: {
    bg: "bg-[#EEF2FB]",
    border: "border-[#6F82BA]/28 hover:border-[#6F82BA]/48",
    accent: "text-[#374B87]",
    accentBg: "bg-[#6F82BA]/16 text-[#29396B]",
    hoverShadow: "hover:shadow-[0_20px_46px_-20px_rgba(55,75,135,0.22)]",
    divider: "border-[#6F82BA]/18",
  },
};

function getProjectStatus(p: ProjectDetail): "LIVE" | "PROTOTYPE" | "CONCEPT" {
  if (p.isLive) return "LIVE";
  if (p.isStartupExperience) return "PROTOTYPE";
  return "CONCEPT";
}

function getHostname(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/** Quiet, unboxed metadata label (no noisy pill sandwiches) */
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
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.09em]">
      <span className={`font-mono tabular-nums ${accentClass}`}>{indexLabel}</span>
      <span aria-hidden className="text-slate-400">·</span>
      <span className={accentClass}>{status}</span>
      <span aria-hidden className="text-slate-400">·</span>
      <span className="text-[#475569]">{p.category}</span>
    </div>
  );
}

/** Consistent action hierarchy: Live Demo (primary), Case Study (editorial), GitHub (secondary) */
function ProjectActions({
  p,
  onCase,
  compact = false,
}: {
  p: ProjectDetail;
  onCase?: () => void;
  compact?: boolean;
}) {
  const sizeClass = compact
    ? "min-h-[38px] px-4 py-2 text-[0.8rem]"
    : "min-h-[42px] px-5 py-2.5 text-[0.84rem]";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {p.liveDemoUrl && (
        <a
          href={p.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`group/cta inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F1E33] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(15,30,51,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B3354] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33]/40 focus-visible:ring-offset-2 ${sizeClass}`}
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
          className={`group/case inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0F1E33]/18 bg-white/85 font-semibold text-[#0F1E33] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1E33]/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E33]/30 focus-visible:ring-offset-2 ${sizeClass}`}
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
          className={`group/gh inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300/80 bg-white/60 font-medium text-[#1E293B] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${sizeClass}`}
        >
          <Github size={compact ? 13 : 14} className="shrink-0" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}

/** Browser-window frame for genuine desktop screenshots (exact natural ratio, zero cropping) */
function BrowserPreviewFrame({
  src,
  mobileSrc,
  alt,
  url,
  onClick,
  aspectClass = "aspect-[16/10]",
  isPortraitStage = false,
}: {
  src: string;
  mobileSrc?: string;
  alt: string;
  url?: string;
  onClick: () => void;
  aspectClass?: string;
  isPortraitStage?: boolean;
}) {
  const host = getHostname(url);

  return (
    <div className="relative">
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
        aria-label={`Inspect case study for ${alt}`}
        className="cursor-pointer overflow-hidden rounded-[1.25rem] border border-slate-900/10 bg-white/95 shadow-[0_18px_42px_-20px_rgba(15,30,51,0.22)] transition-shadow duration-300 group-hover:shadow-[0_24px_52px_-20px_rgba(15,30,51,0.3)]"
      >
        {/* Minimal browser chrome bar */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/75 bg-slate-50/95 px-3.5 py-2">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-slate-300/90" />
            <span className="h-2 w-2 rounded-full bg-slate-300/90" />
            <span className="h-2 w-2 rounded-full bg-slate-300/90" />
          </div>
          {host && (
            <span className="truncate font-mono text-[10.5px] text-slate-500">{host}</span>
          )}
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open live site ${host ?? ""}`}
              className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-semibold text-[#1E6A99] transition-colors hover:text-[#0F1E33]"
            >
              Live
              <ExternalLink size={10} />
            </a>
          ) : (
            <span className="w-6 shrink-0" aria-hidden />
          )}
        </div>

        {/* Genuine screenshot rendered at its exact natural aspect ratio */}
        {isPortraitStage ? (
          <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#FFFFFF_0%,#FFF4EC_58%,#FBE5D8_100%)] p-3 sm:p-5">
            <div className="h-full overflow-hidden rounded-[1.15rem] border border-orange-950/12 bg-white shadow-[0_18px_38px_-14px_rgba(124,45,18,0.28)]">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        ) : (
          <div className="overflow-hidden bg-slate-50">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`${aspectClass} w-full object-contain object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
            />
          </div>
        )}
      </div>

      {/* Render genuine mobile preview frame only when a real mobile screenshot is provided */}
      {mobileSrc && (
        <div className="pointer-events-none absolute -bottom-3 -right-2 hidden w-[22%] max-w-[116px] overflow-hidden rounded-[1rem] border-2 border-white bg-white shadow-[0_14px_30px_-10px_rgba(15,30,51,0.32)] sm:block">
          <img
            src={mobileSrc}
            alt={`Mobile view — ${alt}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}

/** Honest replaceable preview slot for projects awaiting genuine screenshot captures */
function ReplaceablePreviewStage({
  p,
  variant,
  onCase,
}: {
  p: ProjectDetail;
  variant: "pathfinder" | "chatbot";
  onCase: () => void;
}) {
  const isPathfinder = variant === "pathfinder";
  const host = getHostname(p.liveDemoUrl);
  const shot = PROJECT_SCREENSHOTS[p.id];

  // If a real desktop screenshot is later added in projectScreenshots.ts, automatically render it in the browser frame!
  if (shot?.desktop) {
    return (
      <BrowserPreviewFrame
        src={shot.desktop}
        mobileSrc={shot.mobile}
        alt={`Screenshot of ${p.title}`}
        url={p.liveDemoUrl}
        aspectClass={shot.desktopAspectClass}
        isPortraitStage={shot.isPortraitStage}
        onClick={onCase}
      />
    );
  }

  return (
    <div className="flex h-full min-h-[260px] flex-col overflow-hidden rounded-[1.25rem] border border-slate-900/10 bg-white/90 shadow-[0_18px_42px_-20px_rgba(15,30,51,0.18)] sm:min-h-[320px] lg:min-h-[360px]">
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/75 bg-white/95 px-4 py-2.5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </div>
        <span className="truncate font-mono text-[10.5px] text-slate-500">
          {host ?? "awaiting genuine screenshot"}
        </span>
        {p.liveDemoUrl ? (
          <a
            href={p.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${p.title} live site`}
            className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-semibold text-[#1E6A99] transition-colors hover:text-[#0F1E33]"
          >
            Open
            <ExternalLink size={11} />
          </a>
        ) : (
          <span className="w-6 shrink-0" aria-hidden />
        )}
      </div>

      {/* Honest replaceable image slot */}
      <div
        className={`relative flex flex-1 flex-col items-center justify-center px-6 py-10 text-center sm:px-10 ${
          isPathfinder
            ? "bg-[radial-gradient(circle_at_30%_25%,#FFFFFF_0%,#F1EEFF_60%,#E7E1FC_100%)]"
            : "bg-[radial-gradient(circle_at_70%_25%,#FFFFFF_0%,#EAF6FF_60%,#DCF0FD_100%)]"
        }`}
      >
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-white/95 shadow-[0_10px_24px_-10px_rgba(15,30,51,0.18)] transition-transform duration-300 group-hover:scale-105 ${
            isPathfinder
              ? "border-[#8876C8]/30 text-[#5B47A6]"
              : "border-[#559CC8]/30 text-[#1E6A99]"
          }`}
        >
          {isPathfinder ? <Compass size={26} strokeWidth={1.8} /> : <MessageSquareText size={26} strokeWidth={1.8} />}
        </div>

        <p className="mt-5 font-editorial text-2xl text-[#0F1E33] sm:text-[1.75rem]">
          {p.title}
        </p>

        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <ImagePlus size={13} className="shrink-0 opacity-75" aria-hidden />
          <span>Genuine screenshot slot — upload real image to display</span>
        </p>

        {shot?.expectedAssetHint && (
          <p className="mt-1.5 font-mono text-[10.5px] text-[#64748B]">
            Replace via {shot.expectedAssetHint}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {p.liveDemoUrl ? (
            <a
              href={p.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/open inline-flex items-center gap-1.5 rounded-full border border-[#559CC8]/40 bg-white/95 px-4 py-2 text-xs font-semibold text-[#16537A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E6A99]/60 hover:bg-white"
            >
              <span>Open live deployment</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover/open:-translate-y-0.5 group-hover/open:translate-x-0.5"
              />
            </a>
          ) : (
            <button
              type="button"
              onClick={onCase}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8876C8]/35 bg-white/95 px-4 py-2 text-xs font-semibold text-[#4C3A91] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5B47A6]/60 hover:bg-white"
            >
              <Mic size={13} aria-hidden />
              <span>View project overview</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Real StuMate 3-step Onboarding Architecture diagram (not a fabricated screenshot) */
function StuMateArchitectureVisual() {
  return (
    <div
      aria-label="StuMate 3-step onboarding flow diagram"
      className="flex h-full min-h-[210px] w-full flex-col justify-between rounded-[1.25rem] border border-[#6F82BA]/25 bg-white/85 p-5 shadow-[0_14px_34px_-20px_rgba(55,75,135,0.25)]"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#374B87]">
        <span className="inline-flex items-center gap-1.5">
          <Users size={13} aria-hidden />
          Onboarding Flow Redesign
        </span>
        <span className="font-mono text-[10.5px] tabular-nums text-[#475569]">
          7 → 3 steps
        </span>
      </div>

      <div className="my-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        {[
          { step: "01", label: "Course & Year", sub: "Context" },
          { step: "02", label: "Core Skills", sub: "Tags" },
          { step: "03", label: "Availability", sub: "Match" },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-[#6F82BA]/22 bg-[#EEF2FB]/70 p-3 transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <p className="font-mono text-[10px] font-bold tabular-nums text-[#374B87]">
              {item.step}
            </p>
            <p className="mt-1 truncate text-xs font-semibold text-[#0F1E33]">
              {item.label}
            </p>
            <p className="mt-0.5 hidden truncate text-[10.5px] text-[#475569] sm:block">
              {item.sub}
            </p>
          </div>
        ))}
      </div>

      <p className="border-t border-[#6F82BA]/15 pt-3 text-[11px] font-medium text-[#475569]">
        Figma Design Tokens · Developer-ready handoff
      </p>
    </div>
  );
}

/** Featured Project 01 — Asymmetric Copy-Left / Tall Stage-Right Editorial Showcase */
function FeaturedPathfinderShowcase({
  p,
  onCase,
}: {
  p: ProjectDetail;
  onCase: () => void;
}) {
  const theme = PASTEL_SURFACES[p.id];
  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] border p-5 shadow-[0_14px_38px_-22px_rgba(91,71,166,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 sm:p-8 lg:p-10 ${theme.bg} ${theme.border} ${theme.hoverShadow}`}
    >
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial narrative */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <ProjectMetaLine p={p} indexLabel="01" accentClass={theme.accent} />

            <h3 className="mt-4 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1E33] sm:text-4xl lg:text-[2.65rem]">
              {p.title}
            </h3>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#2C3E55] sm:text-[1rem]">
              {p.description}
            </p>

            {p.highlights && (
              <div className={`mt-6 border-t pt-5 ${theme.divider}`}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                  Focus areas
                </p>
                <p className="mt-2 text-[0.875rem] font-medium leading-relaxed text-[#1E293B]">
                  {p.highlights.join(" · ")}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 space-y-4">
            <div className={`border-t pt-4 text-xs text-[#475569] ${theme.divider}`}>
              <p>
                <span className="font-semibold text-[#0F1E33]">Contribution: </span>
                {p.contribution}
              </p>
            </div>
            <ProjectActions p={p} onCase={onCase} />
          </div>
        </div>

        {/* Right dominant replaceable preview stage */}
        <div className="flex flex-col lg:col-span-7">
          <ReplaceablePreviewStage p={p} variant="pathfinder" onCase={onCase} />
        </div>
      </div>
    </article>
  );
}

/** Featured Project 02 — Reversed Browser-Stage-Left / Narrative-Right Showcase */
function FeaturedChatbotShowcase({
  p,
  onCase,
}: {
  p: ProjectDetail;
  onCase: () => void;
}) {
  const theme = PASTEL_SURFACES[p.id];
  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] border p-5 shadow-[0_14px_38px_-22px_rgba(30,106,153,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 sm:p-8 lg:p-10 ${theme.bg} ${theme.border} ${theme.hoverShadow}`}
    >
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left dominant preview stage (reversed composition from 01) */}
        <div className="order-2 flex flex-col lg:order-1 lg:col-span-7">
          <ReplaceablePreviewStage p={p} variant="chatbot" onCase={onCase} />
        </div>

        {/* Right editorial narrative */}
        <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5">
          <div>
            <ProjectMetaLine p={p} indexLabel="02" accentClass={theme.accent} />

            <h3 className="mt-4 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1E33] sm:text-4xl lg:text-[2.65rem]">
              {p.title}
            </h3>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#2C3E55] sm:text-[1rem]">
              {p.description}
            </p>

            {p.highlights && (
              <div className={`mt-6 border-t pt-5 ${theme.divider}`}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#475569]">
                  Focus areas
                </p>
                <p className="mt-2 text-[0.875rem] font-medium leading-relaxed text-[#1E293B]">
                  {p.highlights.join(" · ")}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 space-y-4">
            <div className={`border-t pt-4 text-xs text-[#475569] ${theme.divider}`}>
              <p>
                <span className="font-semibold text-[#0F1E33]">Contribution: </span>
                {p.contribution}
              </p>
            </div>
            <ProjectActions p={p} onCase={onCase} />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Wide editorial gallery showcase (used for AccessGap & Udyog Mitra with alternating image sides) */
function WideGalleryCard({
  p,
  indexLabel,
  reverse = false,
  extra,
  onCase,
}: {
  p: ProjectDetail;
  indexLabel: string;
  reverse?: boolean;
  extra?: ReactNode;
  onCase: () => void;
}) {
  const theme = PASTEL_SURFACES[p.id] ?? PASTEL_SURFACES["accessgap"];

  return (
    <article
      className={`group overflow-hidden rounded-[1.85rem] border p-4 shadow-[0_12px_32px_-20px_rgba(15,30,51,0.16)] transition-all duration-300 ease-out hover:-translate-y-1 sm:p-7 ${theme.bg} ${theme.border} ${theme.hoverShadow}`}
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
        <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          {PROJECT_SCREENSHOTS[p.id]?.desktop && (
            <BrowserPreviewFrame
              src={PROJECT_SCREENSHOTS[p.id].desktop!}
              mobileSrc={PROJECT_SCREENSHOTS[p.id].mobile}
              alt={`Screenshot of ${p.title}`}
              url={p.liveDemoUrl}
              aspectClass={PROJECT_SCREENSHOTS[p.id].desktopAspectClass}
              isPortraitStage={PROJECT_SCREENSHOTS[p.id].isPortraitStage}
              onClick={onCase}
            />
          )}
        </div>

        <div className={`flex flex-col justify-between lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
          <div>
            <ProjectMetaLine p={p} indexLabel={indexLabel} accentClass={theme.accent} />

            <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#0F1E33] sm:text-3xl">
              {p.title}
            </h3>

            <p className="mt-3 text-[0.9rem] leading-relaxed text-[#2C3E55] sm:text-[0.94rem]">
              {p.description}
            </p>

            {extra}

            <div className={`mt-5 border-t pt-4 text-xs leading-relaxed text-[#475569] ${theme.divider}`}>
              <p>
                <span className="font-semibold text-[#0F1E33]">{p.role}</span>
                <span aria-hidden className="mx-2 text-slate-400">·</span>
                <span>{p.tools.slice(0, 4).join(" · ")}</span>
              </p>
            </div>
          </div>

          <div className="mt-5">
            <ProjectActions p={p} onCase={onCase} compact />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Varied asymmetric gallery card for secondary projects */
function GalleryCard({
  p,
  indexLabel,
  spanClass,
  horizontal = false,
  isStuMate = false,
  onCase,
}: {
  p: ProjectDetail;
  indexLabel: string;
  spanClass: string;
  horizontal?: boolean;
  isStuMate?: boolean;
  onCase: () => void;
}) {
  const theme = PASTEL_SURFACES[p.id] ?? PASTEL_SURFACES["first-week"];

  return (
    <article
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.75rem] border p-4 shadow-[0_12px_30px_-20px_rgba(15,30,51,0.14)] transition-all duration-300 ease-out hover:-translate-y-1 sm:p-6 ${spanClass} ${theme.bg} ${theme.border} ${theme.hoverShadow}`}
    >
      <div
        className={`flex flex-1 flex-col gap-5 ${
          horizontal ? "md:grid md:grid-cols-12 md:items-center md:gap-7" : ""
        }`}
      >
        <div className={horizontal ? "md:col-span-6" : ""}>
          {isStuMate && !PROJECT_SCREENSHOTS[p.id]?.desktop ? (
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
              className="cursor-pointer"
            >
              <StuMateArchitectureVisual />
            </div>
          ) : (
            PROJECT_SCREENSHOTS[p.id]?.desktop && (
              <BrowserPreviewFrame
                src={PROJECT_SCREENSHOTS[p.id].desktop!}
                mobileSrc={PROJECT_SCREENSHOTS[p.id].mobile}
                alt={`Screenshot of ${p.title}`}
                url={p.liveDemoUrl}
                aspectClass={PROJECT_SCREENSHOTS[p.id].desktopAspectClass}
                onClick={onCase}
              />
            )
          )}
        </div>

        <div className={`flex min-w-0 flex-1 flex-col justify-between ${horizontal ? "md:col-span-6" : ""}`}>
          <div>
            <ProjectMetaLine p={p} indexLabel={indexLabel} accentClass={theme.accent} />

            <h3 className="mt-2.5 text-xl font-bold leading-tight tracking-[-0.025em] text-[#0F1E33] sm:text-2xl">
              {p.title}
            </h3>

            <p className="mt-2 text-[0.88rem] leading-relaxed text-[#2C3E55]">
              {p.description}
            </p>

            {p.genZPunchline && (
              <p className={`font-editorial mt-2.5 text-[0.94rem] ${theme.accent}`}>
                “{p.genZPunchline}”
              </p>
            )}

            <p className="mt-3 text-[11.5px] font-medium text-[#475569]">
              <span className="font-semibold text-[#0F1E33]">{p.role}</span>
              <span aria-hidden className="mx-1.5 text-slate-400">·</span>
              <span>{p.tools.slice(0, 3).join(" · ")}</span>
            </p>
          </div>

          <div className="mt-5">
            <ProjectActions p={p} onCase={onCase} compact />
          </div>
        </div>
      </div>
    </article>
  );
}

function CaseStudyRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-1.5 border-t border-slate-200/80 py-5 md:grid-cols-[11rem_1fr] md:gap-8">
      <h4 className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#475569]">
        {label}
      </h4>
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
  const galleryCount = [accessgap, udyog, moodMoney, receipts, firstWeek, stuMate].filter(Boolean).length;

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-12 sm:py-16 md:py-20">
      <Container>
        {/* Editorial Section Introduction */}
        <header className="flex flex-col gap-6 border-b border-sky-200/60 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#33547A]">
              <span aria-hidden className="h-[1px] w-7 bg-[#33547A]/60" />
              <span>Selected Work / 2025–2026</span>
            </p>
            <h2
              id="work-title"
              className="mt-3 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0F1E33] sm:text-5xl md:text-[3.25rem]"
            >
              Ideas into{" "}
              <span className="font-editorial font-normal text-[#33547A]">
                experiences.
              </span>
            </h2>
            <p className="mt-3.5 max-w-xl text-[0.95rem] leading-relaxed text-[#3B526E] sm:text-[1.05rem]">
              A collection of digital products, AI experiments and interfaces I’ve designed and built.
            </p>
          </div>

          {/* Minimal interactive filter bar */}
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-300/60 bg-white/75 p-1 shadow-[0_6px_18px_-10px_rgba(15,30,51,0.16)] backdrop-blur-md"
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
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:min-h-0 ${
                  filter === tab.id
                    ? "bg-[#0F1E33] text-white shadow-xs"
                    : "text-[#334E6E] hover:bg-slate-100 hover:text-[#0F1E33]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* 1. Prominent Featured Projects (distinct alternating compositions) */}
        {(filter === "all" || filter === "featured") && (
          <div className="mt-9 space-y-6 sm:mt-11 sm:space-y-8">
            {pathfinder && (
              <FeaturedPathfinderShowcase p={pathfinder} onCase={() => setActive(pathfinder)} />
            )}
            {chatbot && (
              <FeaturedChatbotShowcase p={chatbot} onCase={() => setActive(chatbot)} />
            )}
          </div>
        )}

        {/* 2. Additional Project Gallery (all 6 existing projects preserved with varied layouts) */}
        {(filter === "all" || filter === "gallery") && (
          <div className="mt-14 sm:mt-16">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#33547A]">
                  Project Gallery
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[#0F1E33] sm:text-3xl">
                  Shipped products &amp;{" "}
                  <span className="font-editorial font-normal text-[#33547A]">
                    design sprints
                  </span>
                </h3>
              </div>
              <p className="text-xs font-medium text-[#475569]">
                {galleryCount} projects · Click any preview for details
              </p>
            </div>

            <div className="space-y-6 sm:space-y-7">
              {accessgap && (
                <WideGalleryCard
                  p={accessgap}
                  indexLabel="03"
                  extra={
                    <p className="mt-4 text-xs font-semibold leading-relaxed text-[#256D4E]">
                      {ACCESSGAP_STEPS.join(" → ")}
                    </p>
                  }
                  onCase={() => setActive(accessgap)}
                />
              )}

              {udyog && (
                <WideGalleryCard
                  p={udyog}
                  indexLabel="04"
                  reverse
                  extra={
                    udyog.quote ? (
                      <blockquote className="font-editorial mt-4 text-[0.95rem] leading-snug text-[#8C3D22]">
                        {udyog.quote}
                      </blockquote>
                    ) : null
                  }
                  onCase={() => setActive(udyog)}
                />
              )}

              {/* Asymmetric Bento Pair 1 */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {moodMoney && (
                  <GalleryCard
                    p={moodMoney}
                    indexLabel="05"
                    spanClass="lg:col-span-5"
                    onCase={() => setActive(moodMoney)}
                  />
                )}
                {receipts && (
                  <GalleryCard
                    p={receipts}
                    indexLabel="06"
                    spanClass="lg:col-span-7"
                    horizontal
                    onCase={() => setActive(receipts)}
                  />
                )}
              </div>

              {/* Balanced Pair 2 */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {firstWeek && (
                  <GalleryCard
                    p={firstWeek}
                    indexLabel="07"
                    spanClass="lg:col-span-6"
                    onCase={() => setActive(firstWeek)}
                  />
                )}
                {stuMate && (
                  <GalleryCard
                    p={stuMate}
                    indexLabel="08"
                    spanClass="lg:col-span-6"
                    isStuMate
                    onCase={() => setActive(stuMate)}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </Container>

      {/* Detailed Editorial Case Study Modal (verified data only) */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1rem)] max-w-4xl gap-0 overflow-y-auto rounded-[1.75rem] border border-slate-200/90 bg-white p-0 shadow-2xl sm:w-[calc(100%-2rem)] sm:max-w-4xl">
          {active && (
            <div>
              <div
                className={`p-5 pr-14 sm:p-8 sm:pr-16 md:p-10 md:pr-16 ${
                  PASTEL_SURFACES[active.id]?.bg ?? "bg-slate-50"
                }`}
              >
                <DialogHeader className="space-y-0 text-left">
                  <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#475569]">
                    {getProjectStatus(active)} · {active.category}
                  </p>
                  <DialogTitle className="mt-2 break-words text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0F1E33] sm:text-3xl md:text-4xl">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-[#2C3E55] sm:text-base">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-900/10 pt-4 text-sm text-[#334155]">
                  <p>
                    <span className="font-semibold text-[#0F1E33]">Role: </span>
                    {active.role}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F1E33]">Timeline: </span>
                    {active.timeline}
                  </p>
                </div>

                <div className="mt-6">
                  <ProjectActions p={active} />
                </div>
              </div>

              {/* Genuine Screenshot / Replaceable Slot Section */}
              <div className="px-5 pt-6 sm:px-8 md:px-10">
                {PROJECT_SCREENSHOTS[active.id]?.desktop ? (
                  <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-inner">
                      <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2 text-[10.5px] font-mono text-slate-500">
                        <span>{getHostname(active.liveDemoUrl) ?? "Desktop interface"}</span>
                        {active.liveDemoUrl && (
                          <a
                            href={active.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-sans font-semibold text-[#1E6A99] hover:text-[#0F1E33]"
                          >
                            Open live <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                      <img
                        src={PROJECT_SCREENSHOTS[active.id].desktop}
                        alt={`Genuine interface screenshot of ${active.title}`}
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                    {PROJECT_SCREENSHOTS[active.id]?.mobile && (
                      <div className="mx-auto w-44 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md">
                        <img
                          src={PROJECT_SCREENSHOTS[active.id].mobile}
                          alt={`Mobile interface screenshot of ${active.title}`}
                          referrerPolicy="no-referrer"
                          className="h-auto w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                ) : active.id === "stumate" ? (
                  <div className="space-y-2.5">
                    <StuMateArchitectureVisual />
                    <p className="text-center font-mono text-[10.5px] text-[#64748B]">
                      Optional real screenshot slot: {PROJECT_SCREENSHOTS[active.id]?.expectedAssetHint}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center">
                    <ImagePlus size={24} className="text-slate-400" aria-hidden />
                    <p className="mt-2.5 text-sm font-semibold text-[#0F1E33]">
                      Genuine screenshot slot
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#475569]">
                      Add a real screenshot at{" "}
                      <span className="font-mono text-[#0F1E33]">
                        {PROJECT_SCREENSHOTS[active.id]?.expectedAssetHint}
                      </span>{" "}
                      and wire it in <span className="font-mono">projectScreenshots.ts</span>.
                      {active.liveDemoUrl ? " In the meantime, the Live Demo button opens the deployment directly." : ""}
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
                          <span className="font-mono text-xs font-bold tabular-nums text-[#33547A]">
                            {s.number}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0F1E33]">{s.title}</p>
                            <p className="mt-0.5 text-sm text-[#475569]">{s.summary}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </CaseStudyRow>

                <CaseStudyRow label="Key features">
                  {active.highlights && active.highlights.length > 0 ? (
                    <p className="font-medium text-[#0F1E33]">
                      {active.highlights.join(" · ")}
                    </p>
                  ) : active.visualHighlights.length > 0 ? (
                    <ul className="space-y-2.5">
                      {active.visualHighlights.map((h) => (
                        <li key={h.title}>
                          <p className="font-semibold text-[#0F1E33]">{h.title}</p>
                          <p className="text-sm text-[#475569]">{h.caption}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#475569]">To be added.</p>
                  )}
                </CaseStudyRow>

                <CaseStudyRow label="Tools & technologies">
                  <p className="font-medium text-[#0F1E33]">
                    {active.tools.join(" · ")}
                  </p>
                </CaseStudyRow>

                <CaseStudyRow label="Outcome & learnings">
                  {active.hackathonNote ||
                  active.statusNote ||
                  active.processAndImplementation.takeaway ? (
                    <div className="space-y-2">
                      {active.hackathonNote && (
                        <p className="font-medium text-[#0F1E33]">{active.hackathonNote}</p>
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
