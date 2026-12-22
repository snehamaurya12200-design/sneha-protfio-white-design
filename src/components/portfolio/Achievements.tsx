import { useState } from "react";
import { ArrowUpRight, Award, ExternalLink, FileText, Trophy } from "lucide-react";
import { CERTIFICATES_DATA, type CertificateItem } from "@/data/certificatesData";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Container, SectionHead } from "./Section";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "awards", label: "Awards" },
  { id: "hackathons", label: "Hackathons" },
  { id: "courses", label: "Courses" },
  { id: "simulations", label: "Simulations" },
] as const;

const SPOTLIGHT_IDS = [
  "nexaforge-1st-runner-up",
  "prompt-run-finalist",
  "webrush-excellence",
];

const PODIUM_STYLES = [
  {
    card: "surface-amber",
    label: "text-amber-950 bg-amber-200/85 border-amber-500/50",
    tilt: "md:-rotate-[0.8deg] hover:rotate-0",
    rank: "1st Runner-Up",
  },
  {
    card: "surface-lavender",
    label: "text-[#2e1065] bg-purple-200/85 border-purple-400/55",
    tilt: "md:translate-y-0 md:hover:-translate-y-1.5",
    rank: "Top 10 · 6th Place",
  },
  {
    card: "surface-teal",
    label: "text-[#0f4c46] bg-teal-200/85 border-teal-500/50",
    tilt: "md:rotate-[0.8deg] hover:rotate-0",
    rank: "Rank #28",
  },
];

function getCertCardTint(categories: string[]) {
  if (categories.includes("awards")) return "surface-amber";
  if (categories.includes("hackathons")) return "surface-cyan";
  if (categories.includes("courses")) return "surface-lavender";
  return "surface-teal";
}

export function Achievements() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<CertificateItem | null>(null);

  const spotlight = CERTIFICATES_DATA.filter((c) => SPOTLIGHT_IDS.includes(c.id));
  const showSpotlight = filter === "all" || filter === "awards";

  const filtered = CERTIFICATES_DATA.filter(
    (c) => filter === "all" || c.categories.includes(filter),
  );
  const galleryList = showSpotlight
    ? filtered.filter((c) => !SPOTLIGHT_IDS.includes(c.id))
    : filtered;
  const visible = showAll ? galleryList : galleryList.slice(0, 6);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="relative py-10 sm:py-14 md:py-16"
    >
      <Container>
        <SectionHead
          id="achievements"
          eyebrow={`Awards & Credentials · ${CERTIFICATES_DATA.length} Verified`}
          title={
            <>
              Recognition &amp;{" "}
              <span className="font-editorial bg-gradient-to-r from-amber-700 via-rose-600 to-sky-700 bg-clip-text font-normal text-transparent">
                milestones
              </span>
            </>
          }
          intro="National AI competitions, timed frontend sprints, and verified credentials. Tap any card to inspect."
          action={
            <div
              role="group"
              aria-label="Filter certificates"
              className="surface-ice no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-full p-1 sm:inline-flex sm:w-auto"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => {
                    setFilter(f.id);
                    setShowAll(false);
                  }}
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

        {/* 3 Prismatic Tilted Podium Glass Cards */}
        {showSpotlight && spotlight.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 md:gap-6">
            {spotlight.map((item, idx) => {
              const style = PODIUM_STYLES[idx] ?? PODIUM_STYLES[0];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item)}
                  className={`group glass-edge flex h-full flex-col overflow-hidden rounded-[1.75rem] p-3 text-left transition-all duration-300 hover:-translate-y-1 sm:p-3.5 ${style.card} ${style.tilt}`}
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-300/60 bg-white/90 p-1.5 shadow-inner">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl bg-amber-100">
                        <Trophy size={28} className="text-amber-700" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.06em] ${style.label}`}
                      >
                        <Trophy size={11} />
                        {style.rank}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#2c4565]">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[0.98rem] font-bold leading-snug tracking-tight text-[#0c2340] group-hover:text-[#0369a1]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#1e3a5f]">
                      {item.keyTakeaway}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-slate-500/20 pt-3 text-[11px] font-bold text-[#1e3a5f]">
                      <span className="truncate">{item.issuer}</span>
                      <ArrowUpRight size={14} className="shrink-0 text-[#0369a1] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Tinted Translucent Credential Deck */}
        {galleryList.length > 0 && (
          <div className={showSpotlight ? "mt-10 sm:mt-12" : "mt-8 sm:mt-10"}>
            <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {visible.map((c) => (
                <li key={c.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setActive(c)}
                    className={`group glass-edge flex h-full w-full items-start gap-3.5 rounded-2xl p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 sm:p-4 ${getCertCardTint(c.categories)}`}
                  >
                    <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-300/60 bg-white/95 p-1 shadow-2xs">
                      {c.imageUrl ? (
                        <img
                          src={c.imageUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <Award size={22} className="text-[#0369a1]" aria-hidden />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#0369a1]">
                        {c.issuer} · {c.year}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#0c2340] group-hover:text-[#0369a1]">
                        {c.title}
                      </h3>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#075985]">
                        Inspect <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>

            {galleryList.length > 6 && (
              <div className="mt-7 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((s) => !s)}
                  className="surface-cyan btn px-6 font-semibold text-[#0c2340] hover:brightness-95"
                >
                  {showAll ? "Show fewer" : `Show all ${galleryList.length} credentials`}
                </button>
              </div>
            )}
          </div>
        )}
      </Container>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="glass-panel glass-edge max-h-[90dvh] w-[calc(100%-1rem)] max-w-5xl gap-0 overflow-y-auto rounded-2xl border border-white/85 bg-white/96 p-0 shadow-2xl backdrop-blur-3xl sm:w-[calc(100%-2rem)] sm:max-w-5xl sm:rounded-3xl">
          {active && (
            <div className="grid md:grid-cols-[1.4fr_1fr]">
              <div className="flex items-center justify-center p-4 pt-12 sm:p-6 md:p-8">
                {active.imageUrl ? (
                  <div className="w-full overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-1.5 shadow-inner sm:p-2">
                    <img
                      src={active.imageUrl}
                      alt={`Certificate: ${active.title}`}
                      className="max-h-[45dvh] w-full rounded-xl object-contain md:max-h-[68vh]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white/70 text-muted-foreground shadow-inner">
                    <Award size={48} className="text-ice-deep opacity-80" aria-hidden />
                    <span className="font-medium">Verified Certificate</span>
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-col p-4 pt-1 sm:p-6 sm:pt-2 md:pl-2 md:pr-12 md:pt-8">
                <DialogHeader className="space-y-0 text-left">
                  <p className="eyebrow text-sky-800">{active.issuer}</p>
                  <DialogTitle className="mt-2 break-words text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl md:text-3xl">
                    {active.title}
                  </DialogTitle>
                  <p className="meta mt-2 text-xs sm:text-sm">
                    Issued: <span className="font-medium text-foreground/80">{active.issueDate}</span>
                    {active.badge ? ` · ${active.badge}` : ""}
                  </p>
                  <DialogDescription className="mt-4 text-[0.9375rem] leading-relaxed text-foreground/80">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>

                {active.details.skillsDemonstrated.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-sky-200/55 bg-sky-50/45 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ice-deep">
                      Skills Demonstrated
                    </p>
                    <p className="meta mt-1.5 text-xs font-medium text-foreground/85 sm:text-[0.875rem]">
                      {active.details.skillsDemonstrated.join(" · ")}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {active.pdfUrl && (
                    <a href={active.pdfUrl} target="_blank" rel="noreferrer" className="btn btn-solid btn-sm">
                      <FileText size={14} /> Open PDF
                    </a>
                  )}
                  {active.imageUrl && (
                    <a href={active.imageUrl} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">
                      Full image <ExternalLink size={14} />
                    </a>
                  )}
                  {active.details.verificationUrl && (
                    <a href={active.details.verificationUrl} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">
                      Issuer site <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
