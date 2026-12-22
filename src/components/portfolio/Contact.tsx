import { useState } from "react";
import { ArrowUpRight, Download, FileText, Github, Linkedin, Mail } from "lucide-react";
import { RESUME_DATA } from "@/data/resumeData";
import { Container } from "./Section";
import { ResumeModal } from "./ResumeModal";

export function Contact({ onOpenStudio }: { onOpenStudio?: () => void }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeMode, setResumeMode] = useState<"pdf" | "structured">("pdf");

  const links = [
    {
      href: `mailto:${RESUME_DATA.email}`,
      label: "Email",
      value: RESUME_DATA.email,
      icon: Mail,
      surface: "surface-cyan",
      tint: "text-[#0369a1] bg-sky-200/90 border-sky-400/60",
    },
    {
      href: RESUME_DATA.linkedinUrl,
      label: "LinkedIn",
      value: "linkedin.com/in/sneha-maurya",
      icon: Linkedin,
      surface: "surface-lavender",
      tint: "text-[#4338ca] bg-indigo-200/90 border-indigo-400/60",
    },
    {
      href: RESUME_DATA.githubUrl,
      label: "GitHub",
      value: "snehamaurya12200-design",
      icon: Github,
      surface: "surface-ice",
      tint: "text-[#0c2340] bg-slate-200/90 border-slate-400/55",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative pb-8 pt-6 sm:pb-12 sm:pt-10 md:pt-12"
    >
      <Container>
        <div className="surface-cobalt glass-edge relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-cyan-300/45 via-indigo-200/30 to-transparent blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-gradient-to-tr from-sky-300/40 via-purple-200/25 to-transparent blur-3xl"
          />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            {/* Memorable Editorial Invitation */}
            <div className="min-w-0">
              <p className="eyebrow inline-flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.14em] text-[#0369a1] sm:text-xs">
                <span aria-hidden className="h-[1.5px] w-6 rounded-full bg-[#0284c7]" />
                <span>Contact &amp; Opportunities</span>
              </p>

              <h2
                id="contact-title"
                className="mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0c2340] sm:text-4xl lg:text-[3rem]"
              >
                Let’s design something{" "}
                <span className="font-editorial font-normal text-[#0369a1]">
                  clear &amp; human
                </span>
              </h2>

              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[#1e3a5f] sm:text-base">
                Currently open to AI Product Design, Product Design, and UI/UX internships. I’d love to contribute, learn, and build thoughtfully with your team.
              </p>

              {/* Direct Primary CTAs: Email + CV Access */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="btn bg-gradient-to-r from-[#0c2340] to-[#075985] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(12,35,64,0.55)] hover:brightness-110"
                >
                  <Mail size={15} />
                  <span>Send an Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setResumeMode("structured");
                    setResumeOpen(true);
                  }}
                  className="btn border border-sky-500/50 bg-sky-200/80 font-semibold text-[#082f49] shadow-2xs hover:bg-sky-200"
                >
                  <FileText size={15} className="text-[#0369a1]" />
                  <span>View CV</span>
                </button>
                <a
                  href={RESUME_DATA.cvConfig.pdfPath}
                  download={RESUME_DATA.cvConfig.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setResumeMode("pdf");
                    setResumeOpen(true);
                  }}
                  className="btn border border-indigo-400/55 bg-indigo-200/75 font-semibold text-[#1e1b4b] shadow-2xs hover:bg-indigo-200"
                >
                  <Download size={15} className="text-indigo-700" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Tinted Contact Links Stack */}
            <ul className="space-y-3">
              {links.map(({ href, label, value, icon: Icon, surface, tint }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className={`group glass-edge flex items-center gap-3.5 rounded-2xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 sm:p-4 ${surface}`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-2xs transition-transform duration-200 group-hover:scale-105 ${tint}`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#2c4565]">
                        {label}
                      </span>
                      <span className="block truncate text-sm font-bold text-[#0c2340] sm:text-[0.95rem]">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#0369a1] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-sky-400/35 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-semibold text-[#2c4565] sm:text-sm">
            © {new Date().getFullYear()} Sneha Maurya · AI Product Designer &amp; UI/UX
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {onOpenStudio && (
              <a
                href="/freelance"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenStudio();
                }}
                className="surface-blush inline-flex min-h-[36px] items-center rounded-full px-3.5 text-xs font-bold text-[#831843] transition-all hover:-translate-y-0.5 sm:min-h-0 sm:py-1.5"
              >
                Made by Sneha Studio
              </a>
            )}
            <a
              href="#top"
              className="surface-ice inline-flex min-h-[36px] items-center rounded-full px-3.5 text-xs font-bold text-[#0c2340] transition-all hover:-translate-y-0.5 sm:min-h-0 sm:py-1.5"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </Container>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} defaultMode={resumeMode} />
    </section>
  );
}
