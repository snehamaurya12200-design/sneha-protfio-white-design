import { useState } from "react";
import { ArrowUpRight, BookOpen, Github, Sparkles, Star, Layers, ShieldCheck, Cpu } from "lucide-react";
import { PROJECTS_DATA, type ProjectDetail } from "@/data/projectsData";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import previewUdyogMitra from "@/assets/preview-udyogmitra.jpg";
import previewAccessGap from "@/assets/preview-accessgap.jpg";
import previewReceipts from "@/assets/preview-receipts.jpg";
import previewFirstWeek from "@/assets/preview-firstweek.jpg";
import previewMood from "@/assets/preview-moodmoney.jpg";
import { Chip, Container, SectionHead } from "./Section";

// Real screenshots of the live demos and flagship platforms
const PREVIEWS: Record<string, string> = {
  "udyog-mitra": previewUdyogMitra,
  "accessgap": previewAccessGap,
  "your-life-in-rec": previewReceipts,
  "first-week": previewFirstWeek,
  "mood-money": previewMood,
};

const firstSentence = (s: string) => (s.match(/^.+?[.!?](\s|$)/)?.[0] ?? s).trim();

function Actions({ p, onCase, small = false }: { p: ProjectDetail; onCase?: () => void; small?: boolean }) {
  const size = small ? "btn-sm" : "";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.hasCaseStudy && onCase && (
        <button type="button" onClick={onCase} className={`btn btn-solid ${size}`}>
          <BookOpen size={15} /> Case study
        </button>
      )}
      {p.liveDemoUrl && (
        <a
          href={p.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-glass ${size} border-sky-300/60 bg-white/70 hover:bg-sky-50 font-semibold text-sky-950 shadow-xs`}
        >
          Live demo <ArrowUpRight size={15} className="text-sky-600" />
        </a>
      )}
      {p.githubUrl && (
        <a
          href={p.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-glass ${size}`}
          aria-label={`${p.title} on GitHub`}
        >
          <Github size={15} /> GitHub
        </a>
      )}
    </div>
  );
}

function Status({ p }: { p: ProjectDetail }) {
  return p.isLive ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-100/80 px-2.5 py-0.5 text-xs font-bold text-emerald-900 shadow-xs backdrop-blur-md">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
      </span>
      Live
    </span>
  ) : (
    <Chip>{p.isConcept ? "Concept" : "In progress"}</Chip>
  );
}

/** Featured layout for Main Flagship Projects (Udyog Mitra & AccessGap) */
function MainProjectCard({ p, flip, onCase }: { p: ProjectDetail; flip: boolean; onCase: () => void }) {
  const isUdyog = p.id === "udyog-mitra";
  const tintClass = isUdyog
    ? "glass-tint-sky border-sky-300/80 shadow-[0_24px_50px_-12px_rgba(14,165,233,0.18)]"
    : "glass-tint-emerald border-emerald-300/80 shadow-[0_24px_50px_-12px_rgba(16,185,129,0.18)]";

  return (
    <article
      className={`group glass-edge relative grid overflow-hidden rounded-3xl border transition-all duration-300 hover:shadow-[0_28px_60px_-12px_rgba(45,70,110,0.18),0_0_0_1.5px_rgba(186,225,255,0.9)] backdrop-blur-2xl lg:grid-cols-12 ${tintClass}`}
    >
      {/* Top luminous specular highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-white/95 to-transparent"
      />

      {/* Screenshot & Mockup Preview Frame */}
      <div className={`p-3 sm:p-5 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/40 p-1.5 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),0_8px_24px_-6px_rgba(45,65,95,0.08)] backdrop-blur-md">
          {PREVIEWS[p.id] ? (
            <img
              src={PREVIEWS[p.id]}
              alt={`Screenshot of ${p.title}`}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl border border-border/40 object-cover object-top transition-transform duration-500 group-hover:scale-[1.018]"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl bg-slate-100 text-muted-foreground">
              Interactive Preview Available
            </div>
          )}

          {/* Floating live indicator tag on preview */}
          {p.liveDemoUrl && (
            <a
              href={p.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-xs font-bold text-foreground shadow-md backdrop-blur-md hover:bg-sky-50 transition-colors"
            >
              <span>Visit live app</span>
              <ArrowUpRight size={13} className="text-sky-600" />
            </a>
          )}
        </div>
      </div>

      {/* Content & Metadata */}
      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-100/70 px-3 py-0.5 text-xs font-bold text-amber-950 shadow-xs">
            <Star size={12} className="fill-amber-500 text-amber-600" />
            <span>MAIN PROJECT</span>
          </div>
          <Status p={p} />
        </div>

        <p className="eyebrow mt-3 text-xs font-bold uppercase tracking-wider text-sky-800">
          {p.category}
        </p>

        <h3 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {p.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-foreground/85 sm:text-[0.9375rem]">
          {p.description}
        </p>

        {/* Feature highlight bullet pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.slice(1, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-slate-200/60 bg-white/60 px-2 py-0.5 text-[11px] font-semibold text-slate-800 shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Role & Specs Box */}
        <dl className="mt-4 space-y-1.5 rounded-2xl border border-white/60 bg-white/50 p-3.5 text-xs sm:text-sm shadow-xs backdrop-blur-md">
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 font-semibold text-muted-foreground">Role</dt>
            <dd className="font-bold text-foreground">{p.role}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 font-semibold text-muted-foreground">Stack</dt>
            <dd className="text-foreground/90 truncate">{p.tools.join(" · ")}</dd>
          </div>
        </dl>

        <div className="mt-6 lg:mt-auto lg:pt-4">
          <Actions p={p} onCase={onCase} />
        </div>
      </div>
    </article>
  );
}

/** Card for Sub Projects */
function SubProjectCard({ p, onCase }: { p: ProjectDetail; onCase: () => void }) {
  const hasPreview = !!PREVIEWS[p.id];

  return (
    <article className="glass-tile-hover glass-edge flex flex-col rounded-3xl border border-slate-200/70 bg-gradient-to-br from-white/70 via-slate-50/40 to-sky-50/30 p-5 sm:p-6 shadow-sm backdrop-blur-xl transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200/80">
          SUB PROJECT
        </span>
        <Status p={p} />
      </div>

      {hasPreview && (
        <div className="mt-3 overflow-hidden rounded-xl border border-white/60 bg-white/40 p-1 shadow-inner">
          <img
            src={PREVIEWS[p.id]}
            alt={`Screenshot of ${p.title}`}
            loading="lazy"
            className="aspect-[16/9] w-full rounded-lg object-cover object-top transition-transform duration-300 hover:scale-102"
          />
        </div>
      )}

      <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground sm:text-xl">
        {p.title}
      </h3>

      <p className="mt-1 text-xs font-semibold text-muted-foreground">
        {p.category}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-foreground/80 line-clamp-3">
        {firstSentence(p.description || p.problemAndIdea.problem)}
      </p>

      <div className="mt-3 flex flex-wrap gap-1">
        {p.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded bg-white/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 border border-slate-200/50">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200/40 mt-auto">
        <Actions p={p} onCase={onCase} small />
      </div>
    </article>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-2 border-t border-border/70 py-4 md:grid-cols-[11rem_1fr] md:gap-8">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-ice-deep">{label}</h4>
      <div className="text-[0.9375rem] leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}

export function Projects() {
  const [active, setActive] = useState<ProjectDetail | null>(null);
  const [filter, setFilter] = useState<"all" | "main" | "sub">("all");

  const mainProjects = PROJECTS_DATA.filter((p) => p.isMainProject);
  const subProjects = PROJECTS_DATA.filter((p) => !p.isMainProject);

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-8 md:py-12">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-800">
              <Sparkles size={14} className="text-sky-600" />
              <span>Selected Work</span>
            </div>
            <h2 id="work-title" className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-[2.25rem]">
              Products, thought through
            </h2>
            <p className="mt-1.5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Main flagship product systems built for real-world impact, alongside hackathon builds and experimental interaction tools.
            </p>
          </div>

          {/* Project Tier Filter Tabs */}
          <div className="flex items-center gap-1.5 rounded-full border border-sky-200/60 bg-white/60 p-1 shadow-sm backdrop-blur-md self-start md:self-auto">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                filter === "all"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Projects ({PROJECTS_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("main")}
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                filter === "main"
                  ? "bg-sky-600 text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Star size={12} className={filter === "main" ? "fill-white" : "fill-amber-400 text-amber-500"} />
              <span>Main Projects ({mainProjects.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter("sub")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                filter === "sub"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sub Projects ({subProjects.length})
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 1. MAIN FLAGSHIP PROJECTS SECTION                        */}
        {/* ======================================================== */}
        {(filter === "all" || filter === "main") && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-2 border-b border-sky-200/50 pb-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-sky-500 animate-ping" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-950 flex items-center gap-1.5">
                <Star size={14} className="fill-amber-400 text-amber-500" />
                Featured Main Projects · High Impact Products
              </h3>
            </div>

            <div className="space-y-6">
              {mainProjects.map((p, i) => (
                <MainProjectCard
                  key={p.id}
                  p={p}
                  flip={i % 2 === 1}
                  onCase={() => setActive(p)}
                />
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* 2. SUB PROJECTS SECTION                                   */}
        {/* ======================================================== */}
        {(filter === "all" || filter === "sub") && (
          <div className="mt-12 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
              <div className="flex items-center gap-2">
                <Layers size={15} className="text-muted-foreground" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  Sub Projects & Hackathon Builds
                </h3>
              </div>
              <span className="text-xs text-muted-foreground">
                4 Experimental & Startup Builds
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {subProjects.map((p) => (
                <SubProjectCard
                  key={p.id}
                  p={p}
                  onCase={() => setActive(p)}
                />
              ))}
            </div>
          </div>
        )}
      </Container>

      {/* Case Study Deep-Dive Modal */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="glass-panel glass-edge max-h-[90vh] max-w-4xl gap-0 overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-0 shadow-2xl backdrop-blur-3xl sm:max-w-4xl sm:rounded-3xl">
          {active && (
            <div>
              <div className="p-6 pr-16 md:p-10 md:pr-16">
                <DialogHeader className="space-y-0 text-left">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {active.isMainProject ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-950">
                        <Star size={12} className="fill-amber-500 text-amber-600" />
                        MAIN PROJECT
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        SUB PROJECT
                      </span>
                    )}
                    <p className="eyebrow">{active.projectType}</p>
                  </div>
                  <DialogTitle className="mt-2 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mt-3 text-base leading-relaxed text-foreground/80">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 rounded-2xl border border-white/70 bg-white/60 p-4 text-[0.9375rem] shadow-sm">
                  <p>
                    <span className="text-muted-foreground font-medium">Role: </span>
                    <span className="font-semibold text-foreground">{active.role}</span>
                  </p>
                  <p>
                    <span className="text-muted-foreground font-medium">Timeline: </span>
                    <span className="font-semibold text-foreground">{active.timeline}</span>
                  </p>
                </div>
                <div className="mt-6">
                  <Actions p={active} />
                </div>
              </div>

              {PREVIEWS[active.id] && (
                <div className="px-6 md:px-10">
                  <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/50 p-2 shadow-inner">
                    <img
                      src={PREVIEWS[active.id]}
                      alt={`Final solution: ${active.title}`}
                      className="w-full rounded-xl border border-border/40 object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="px-6 pb-8 pt-6 md:px-10 md:pb-10">
                <Block label="Problem">{active.problemAndIdea.problem}</Block>
                <Block label="Users & needs">{active.problemAndIdea.targetUser}</Block>
                <Block label="Solution">{active.problemAndIdea.idea}</Block>
                <Block label="My contribution">{active.contribution}</Block>
                <Block label="Design decisions">
                  <p>{active.processAndImplementation.approach}</p>
                  <ol className="mt-4 space-y-3">
                    {active.processAndImplementation.steps.map((s) => (
                      <li
                        key={s.number}
                        className="grid grid-cols-[2rem_1fr] rounded-xl border border-white/60 bg-white/50 p-3"
                      >
                        <span className="font-bold text-ice-deep">{s.number}</span>
                        <div>
                          <p className="font-semibold text-foreground">{s.title}</p>
                          <p className="text-[0.9375rem] text-muted-foreground">{s.summary}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Block>
                <Block label="Trade-offs">{active.processAndImplementation.challenges}</Block>
                {(active.hackathonNote || active.statusNote) && (
                  <Block label="Outcome">
                    {active.hackathonNote && (
                      <p className="font-medium text-foreground">{active.hackathonNote}</p>
                    )}
                    {active.statusNote && (
                      <p className="mt-1 text-muted-foreground">{active.statusNote}</p>
                    )}
                  </Block>
                )}
                <Block label="Learning">{active.processAndImplementation.takeaway}</Block>
                <Block label="Tools">
                  <div className="flex flex-wrap gap-2">
                    {active.tools.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </Block>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
