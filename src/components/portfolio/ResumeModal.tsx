import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RESUME_DATA } from "@/data/resumeData";
import { Download, ExternalLink, FileText, Mail, MapPin, Eye, Sparkles } from "lucide-react";
import { Chip } from "./Section";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: 'pdf' | 'structured';
}

export function ResumeModal({ open, onOpenChange, defaultMode = 'pdf' }: ResumeModalProps) {
  const { name, headline, location, email, summary, education, skills, projects, achievements, startupExperience, cvConfig } = RESUME_DATA;
  const [viewMode, setViewMode] = useState<'pdf' | 'structured'>(defaultMode);

  // Sync mode whenever modal opens
  useEffect(() => {
    if (open) {
      setViewMode(defaultMode);
    }
  }, [open, defaultMode]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-panel max-h-[92dvh] w-[calc(100%-1rem)] max-w-5xl gap-0 overflow-y-auto rounded-2xl border border-white/80 bg-white/95 p-0 shadow-2xl backdrop-blur-2xl sm:w-[calc(100%-2rem)] sm:max-w-5xl sm:rounded-3xl">
        {/* Header toolbar */}
        <div className="sticky top-0 z-20 flex flex-col items-stretch gap-2.5 border-b border-border/70 bg-white/95 px-4 py-3 pr-14 backdrop-blur-xl sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-4 sm:pr-16 md:px-8 md:pr-16">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="eyebrow">Official Resume &amp; CV</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> ATS-Verified PDF
              </span>
            </div>
            <p className="truncate text-sm font-semibold text-foreground sm:text-base">{name}</p>
          </div>

          {/* View switcher and actions */}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="grid w-full grid-cols-2 rounded-xl border border-border/60 bg-slate-100/80 p-1 sm:flex sm:w-auto">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`flex min-h-[38px] items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition-all min-[360px]:gap-1.5 min-[360px]:px-2.5 sm:min-h-0 sm:whitespace-nowrap sm:px-3 sm:text-xs ${
                  viewMode === 'pdf'
                    ? 'bg-white text-sky-950 shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <FileText size={13} className="shrink-0 text-sky-600" /> PDF Document
              </button>
              <button
                type="button"
                onClick={() => setViewMode('structured')}
                className={`flex min-h-[38px] items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition-all min-[360px]:gap-1.5 min-[360px]:px-2.5 sm:min-h-0 sm:whitespace-nowrap sm:px-3 sm:text-xs ${
                  viewMode === 'structured'
                    ? 'bg-white text-sky-950 shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Sparkles size={13} className="shrink-0 text-indigo-600" /> Structured View
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex">
              <a
                href={cvConfig.pdfPath}
                download={cvConfig.fileName}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid btn-sm min-h-[38px] justify-center px-2.5 text-[11px] shadow-xs min-[360px]:text-xs sm:min-h-0 sm:whitespace-nowrap sm:px-3.5"
                title="Download ATS PDF directly"
              >
                <Download size={14} className="shrink-0" /> Download PDF
              </a>

              <a
                href={cvConfig.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass btn-sm min-h-[38px] justify-center border-sky-200/60 bg-white/70 px-2.5 text-[11px] text-foreground hover:bg-sky-50 min-[360px]:text-xs sm:min-h-0 sm:whitespace-nowrap sm:px-3.5"
                title="Open full PDF in a dedicated tab"
              >
                <ExternalLink size={13} className="shrink-0" /> Open Tab
              </a>
            </div>
          </div>
        </div>

        {/* Modal content body */}
        {viewMode === 'pdf' ? (
          <div className="space-y-3 p-3 sm:p-4 md:p-6">
            {/* Direct action bar */}
            <div className="flex flex-col items-stretch justify-between gap-2.5 rounded-2xl border border-sky-200/70 bg-gradient-to-r from-sky-50/70 via-indigo-50/40 to-white/80 p-3 shadow-xs min-[420px]:flex-row min-[420px]:items-center sm:gap-3 sm:p-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground">Sneha_Maurya_Resume.pdf</p>
                  <p className="text-xs leading-snug text-muted-foreground">Standard A4 format with live hyperlinks, project demos, and technical skills</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={cvConfig.pdfPath}
                  download={cvConfig.fileName}
                  className="btn btn-solid btn-sm min-h-[38px] w-full justify-center min-[420px]:w-auto sm:min-h-0"
                >
                  <Download size={14} className="shrink-0" /> Save File
                </a>
              </div>
            </div>

            {/* Embedded Native PDF Viewer */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-900/5 shadow-inner">
              <object
                data={`${cvConfig.pdfPath}#view=FitH`}
                type="application/pdf"
                className="h-[58dvh] w-full rounded-2xl bg-white sm:h-[70vh] md:h-[76vh]"
              >
                {/* Fallback iframe */}
                <iframe
                  src={`${cvConfig.pdfPath}#view=FitH`}
                  title="Sneha Maurya Resume PDF Viewer"
                  className="h-[58dvh] w-full rounded-2xl bg-white sm:h-[70vh] md:h-[76vh]"
                >
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center sm:p-8">
                    <FileText size={44} className="mb-3 text-sky-600 sm:h-12 sm:w-12" />
                    <p className="text-base font-bold text-foreground">PDF Document Ready</p>
                    <p className="mt-1 max-w-md text-sm text-muted-foreground">
                      Your browser does not support in-line PDF embedding. Click below to view or download.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:gap-3">
                      <a href={cvConfig.pdfPath} download={cvConfig.fileName} className="btn btn-solid btn-sm">
                        <Download size={14} /> Download PDF
                      </a>
                      <a href={cvConfig.pdfPath} target="_blank" rel="noopener noreferrer" className="btn btn-glass btn-sm">
                        <ExternalLink size={14} /> Open in Tab
                      </a>
                    </div>
                  </div>
                </iframe>
              </object>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-6 md:p-10">
            <DialogHeader className="space-y-1 text-left">
              <DialogTitle className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                {name}
              </DialogTitle>
              <DialogDescription className="text-base font-medium text-foreground/85 sm:text-lg">
                {headline}
              </DialogDescription>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-ice-deep" /> {location}
                </span>
                <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Mail size={14} className="text-ice-deep" /> {email}
                </a>
              </div>
            </DialogHeader>

            {/* Summary */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-sky-50/60 via-white/50 to-indigo-50/50 p-4 border border-sky-200/60 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800">Professional Summary</h4>
              <p className="mt-2 text-[0.9375rem] text-foreground/85 leading-relaxed">{summary}</p>
            </div>

            {/* Startup Experience */}
            {startupExperience && (
              <div className="mt-6 border-t border-border/70 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">Startup Experience</h4>
                <div className="mt-2.5 rounded-2xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50/50 via-white/50 to-sky-50/30 p-4 shadow-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <p className="text-base font-bold text-foreground">{startupExperience.role} — <span className="text-indigo-700">{startupExperience.company}</span></p>
                    <span className="text-xs font-semibold text-indigo-900 bg-indigo-100/70 border border-indigo-200/70 px-2 py-0.5 rounded-full">{startupExperience.period}</span>
                  </div>
                  <p className="mt-2 text-[0.9375rem] text-foreground/80 leading-relaxed">{startupExperience.description}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-foreground/75 border-t border-indigo-200/40 pt-2.5">
                    {startupExperience.outcomes.map((o, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-indigo-600 font-bold">•</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Key Projects */}
            <div className="mt-6 border-t border-border/70 pt-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900">Featured Projects (Main &amp; Sub Projects)</h4>
                <span className="text-xs font-medium text-sky-700">Udyog Mitra &amp; AccessGap Highlighted</span>
              </div>
              <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                {projects.map((p) => {
                  const isMain = p.statusBadge.includes('MAIN PROJECT');
                  return (
                    <div
                      key={p.id}
                      className={`min-w-0 rounded-2xl border p-4 shadow-xs transition-all ${
                        isMain
                          ? 'border-sky-300 bg-gradient-to-br from-sky-50/80 via-white to-indigo-50/50 ring-1 ring-sky-300/50'
                          : 'border-sky-200/60 bg-gradient-to-br from-white/70 to-slate-50/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-foreground flex items-center gap-1.5">
                          {p.title}
                          {isMain && (
                            <span className="rounded-full bg-sky-600 px-2 py-0.2 text-[9px] font-bold uppercase tracking-wider text-white">
                              Main
                            </span>
                          )}
                        </p>
                        {p.liveUrl && (
                          <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900" aria-label="Visit project live">
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                      <p className="meta mt-0.5 text-xs font-semibold text-sky-800">{p.statusBadge}</p>
                      <p className="mt-2 text-xs text-foreground/80 leading-relaxed line-clamp-3">{p.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (
                          <span key={t} className="rounded-md border border-sky-200/60 bg-white/80 px-2 py-0.5 text-[0.7rem] font-semibold text-sky-950">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div className="mt-8 border-t border-border/70 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ice-deep">Education</h4>
              <div className="mt-4 space-y-4">
                {education.map((e) => (
                  <div key={e.degree}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="font-semibold text-foreground">{e.degree}</p>
                      <span className="meta">{e.period}</span>
                    </div>
                    <p className="meta">{e.institution} · {e.location}</p>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      {e.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-ice-deep font-bold">›</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Breakdown */}
            <div className="mt-8 border-t border-border/70 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ice-deep">Skills & Competencies</h4>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {skills.map((cat) => (
                  <div key={cat.title} className="rounded-xl border border-white/70 bg-white/60 p-3.5 shadow-xs">
                    <p className="text-xs font-semibold text-foreground">{cat.title}</p>
                    <p className="text-[11px] text-muted-foreground">{cat.subtitle}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Honors & Awards */}
            <div className="mt-8 border-t border-border/70 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ice-deep">Honors & Awards</h4>
              <div className="mt-4 space-y-3">
                {achievements.map((a) => (
                  <div key={a.title} className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{a.title}</p>
                      <p className="meta text-xs">{a.organization} · {a.year}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-sky-200 bg-sky-50/70 px-2.5 py-0.5 text-[0.7rem] font-semibold text-sky-800">
                      {a.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
