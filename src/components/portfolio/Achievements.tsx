import { useState } from "react";
import { Award, ExternalLink, FileText } from "lucide-react";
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

const INITIAL = 8;

function getCertTheme(categories: string[]) {
  if (categories.includes("awards")) {
    return {
      card: "bg-gradient-to-br from-amber-50/60 via-white/30 to-yellow-50/45 border-amber-200/70 shadow-[0_6px_20px_-4px_rgba(245,158,11,0.09)]",
      imgBg: "bg-amber-100/40 border-amber-200/60",
      badge: "text-amber-900 bg-amber-100/80 border-amber-200/70",
    };
  }
  if (categories.includes("hackathons")) {
    return {
      card: "bg-gradient-to-br from-sky-50/60 via-white/30 to-blue-50/45 border-sky-200/70 shadow-[0_6px_20px_-4px_rgba(14,165,233,0.09)]",
      imgBg: "bg-sky-100/40 border-sky-200/60",
      badge: "text-sky-900 bg-sky-100/80 border-sky-200/70",
    };
  }
  if (categories.includes("courses")) {
    return {
      card: "bg-gradient-to-br from-indigo-50/60 via-white/30 to-purple-50/45 border-indigo-200/70 shadow-[0_6px_20px_-4px_rgba(99,102,241,0.09)]",
      imgBg: "bg-indigo-100/40 border-indigo-200/60",
      badge: "text-indigo-900 bg-indigo-100/80 border-indigo-200/70",
    };
  }
  return {
    card: "bg-gradient-to-br from-emerald-50/60 via-white/30 to-teal-50/45 border-emerald-200/70 shadow-[0_6px_20px_-4px_rgba(16,185,129,0.09)]",
    imgBg: "bg-emerald-100/40 border-emerald-200/60",
    badge: "text-emerald-900 bg-emerald-100/80 border-emerald-200/70",
  };
}

export function Achievements() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<CertificateItem | null>(null);
  const list = CERTIFICATES_DATA.filter((c) => filter === "all" || c.categories.includes(filter));
  const visible = showAll ? list : list.slice(0, INITIAL);

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-8 md:py-12">
      <Container>
        <SectionHead
          id="achievements"
          eyebrow="Certificates & awards"
          title="Achievements & certifications"
          intro="Hackathon results, courses and verified job simulations. Open any item to see the original certificate."
        />

        <div role="group" aria-label="Filter certificates" className="mt-5 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-sky-200/50 bg-white/40 p-1 shadow-xs backdrop-blur-xl">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setShowAll(false); }}
              className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                filter === f.id
                  ? "bg-foreground text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_12px_-2px_rgba(20,30,50,0.25)]"
                  : "text-muted-foreground hover:bg-white/80 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((c) => {
            const theme = getCertTheme(c.categories);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setActive(c)}
                  className={`group glass-tile-hover glass-edge flex h-full w-full flex-col rounded-2xl border p-2 sm:p-2.5 text-left transition-all duration-200 backdrop-blur-md ${theme.card}`}
                >
                  <div className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border p-2 shadow-xs backdrop-blur-sm ${theme.imgBg}`}>
                    {c.imageUrl ? (
                      <img
                        src={c.imageUrl}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Award size={32} className="text-ice-deep opacity-70" aria-hidden />
                        <span className="text-xs font-medium">Verified Certificate</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col px-1.5 pb-1 pt-2.5">
                    {c.badge && (
                      <span className={`mb-1.5 inline-block w-fit rounded-md px-1.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider line-clamp-1 border ${theme.badge}`}>
                        {c.badge}
                      </span>
                    )}
                    <h3 className="line-clamp-2 text-[0.875rem] sm:text-[0.9375rem] font-bold leading-snug tracking-tight text-foreground">
                      {c.title}
                    </h3>
                    <p className="meta mt-auto pt-1.5 text-xs sm:text-[0.8125rem]">
                      {c.issuer} · <span className="font-semibold text-foreground/80">{c.year}</span>
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {list.length > INITIAL && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setShowAll((s) => !s)} className="btn btn-glass">
              {showAll ? "Show fewer" : `Show all ${list.length} certificates`}
            </button>
          </div>
        )}
      </Container>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="glass-panel glass-edge max-h-[90vh] max-w-5xl gap-0 overflow-y-auto rounded-3xl border border-white/80 bg-white/90 p-0 shadow-2xl backdrop-blur-3xl sm:max-w-5xl sm:rounded-3xl">
          {active && (
            <div className="grid md:grid-cols-[1.4fr_1fr]">
              <div className="flex items-center justify-center p-4 sm:p-6 md:p-8">
                {active.imageUrl ? (
                  <div className="w-full overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-2 shadow-inner">
                    <img
                      src={active.imageUrl}
                      alt={`Certificate: ${active.title}`}
                      className="max-h-[68vh] w-full rounded-xl object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white/70 text-muted-foreground shadow-inner">
                    <Award size={48} className="text-ice-deep opacity-80" aria-hidden />
                    <span className="font-medium">Verified Certificate</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col p-6 pt-2 md:pl-2 md:pr-12 md:pt-8">
                <DialogHeader className="space-y-0 text-left">
                  <div className="flex items-center gap-2">
                    <p className="eyebrow">{active.issuer}</p>
                    {active.badge && (
                      <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-sky-800">
                        {active.badge}
                      </span>
                    )}
                  </div>
                  <DialogTitle className="mt-2 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                    {active.title}
                  </DialogTitle>
                  <p className="meta mt-2 text-xs sm:text-sm">Issued: <span className="font-medium text-foreground/80">{active.issueDate}</span></p>
                  <DialogDescription className="mt-4 text-[0.9375rem] leading-relaxed text-foreground/80">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>

                {active.details.skillsDemonstrated.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-white/70 bg-white/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ice-deep">Skills Demonstrated</p>
                    <p className="meta mt-1.5 text-xs sm:text-[0.875rem] font-medium text-foreground/85">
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
