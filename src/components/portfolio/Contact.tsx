import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { RESUME_DATA } from "@/data/resumeData";
import { Container } from "./Section";

export function Contact() {
  const links = [
    { href: `mailto:${RESUME_DATA.email}`, label: "Email", value: RESUME_DATA.email, icon: Mail },
    { href: RESUME_DATA.linkedinUrl, label: "LinkedIn", value: "sneha-maurya", icon: Linkedin },
    { href: RESUME_DATA.githubUrl, label: "GitHub", value: "snehamaurya12200-design", icon: Github },
  ];

  const LINK_THEMES = [
    {
      card: "border-sky-200/70 bg-gradient-to-r from-sky-50/70 via-white/40 to-blue-50/50 hover:border-sky-300/90 shadow-2xs",
      iconBg: "border-sky-200/70 bg-sky-100/80 text-sky-700",
    },
    {
      card: "border-indigo-200/70 bg-gradient-to-r from-indigo-50/70 via-white/40 to-purple-50/50 hover:border-indigo-300/90 shadow-2xs",
      iconBg: "border-indigo-200/70 bg-indigo-100/80 text-indigo-700",
    },
    {
      card: "border-purple-200/70 bg-gradient-to-r from-purple-50/70 via-white/40 to-pink-50/50 hover:border-purple-300/90 shadow-2xs",
      iconBg: "border-purple-200/70 bg-purple-100/80 text-purple-700",
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-8 pt-8 md:pt-12">
      <Container>
        <div className="glass-edge relative grid gap-8 rounded-3xl border border-sky-300/60 bg-gradient-to-br from-sky-50/65 via-white/40 to-indigo-50/50 p-6 sm:p-8 md:grid-cols-2 md:p-10 shadow-xl backdrop-blur-2xl">
          {/* Top luminous specular highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
          />

          <div>
            <p className="eyebrow font-bold text-sky-800">Contact & Collaboration</p>
            <h2 id="contact-title" className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-[2.25rem]">
              Let's build something clear
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Hiring for product design or UI/UX? I'd love to design, prototype and learn alongside your team.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={`mailto:${RESUME_DATA.email}`} className="btn btn-solid">
                <Mail size={16} /> Email me
              </a>
              <span className="text-xs font-semibold text-sky-900/80 bg-sky-100/50 border border-sky-200/50 px-2.5 py-1 rounded-full">
                Typically responds within 24h
              </span>
            </div>
          </div>

          <ul className="space-y-2.5 self-center">
            {links.map(({ href, label, value, icon: Icon }, idx) => {
              const theme = LINK_THEMES[idx % LINK_THEMES.length];
              return (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`group glass-tile-hover flex items-center gap-3.5 rounded-2xl border p-3 transition-all duration-200 backdrop-blur-md ${theme.card}`}
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-transform duration-200 group-hover:scale-105 ${theme.iconBg}`}>
                      <Icon size={19} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="meta block text-xs font-bold uppercase tracking-wider text-foreground/60">{label}</span>
                      <span className="block truncate text-sm sm:text-base font-bold text-foreground">{value}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="meta mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-sky-200/40 pt-5">
          <p className="text-xs sm:text-sm font-medium">© {new Date().getFullYear()} Sneha Maurya · AI Product Designer & UI/UX</p>
          <a
            href="#top"
            className="rounded-full border border-sky-200/60 bg-white/60 px-3 py-1 text-xs font-semibold text-foreground/85 transition-colors hover:bg-white hover:text-foreground shadow-2xs"
          >
            Back to top ↑
          </a>
        </footer>
      </Container>
    </section>
  );
}
