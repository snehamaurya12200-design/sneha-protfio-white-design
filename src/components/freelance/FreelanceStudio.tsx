import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  Github,
  Globe,
  Laptop,
  Linkedin,
  Mail,
  Palette,
  Rocket,
  Send,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import {
  AUDIENCE_GROUPS,
  CONCEPT_WORKS,
  STUDIO_PROCESS,
  STUDIO_SERVICES,
  STUDIO_TOOLS,
  type ConceptWork,
  type StudioService,
} from "@/data/freelanceData";
import { RESUME_DATA } from "@/data/resumeData";
import { BrandLogo } from "@/data/skillIcons";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Chip, Container, SectionHead } from "@/components/portfolio/Section";
import glassForm from "@/assets/glass-form.png";

const SERVICE_ICONS: Record<StudioService["id"], typeof Globe> = {
  "business-websites": Globe,
  "personal-portfolios": UserCheck,
  "startup-landing-pages": Rocket,
  "ai-powered-experiences": Sparkles,
};

const SERVICE_THEMES: Record<StudioService["accent"], { card: string; iconBg: string; dot: string }> = {
  sky: {
    card: "glass-tint-sky",
    iconBg: "border-sky-200/80 bg-white/80 text-sky-700",
    dot: "bg-sky-500",
  },
  indigo: {
    card: "glass-tint-indigo",
    iconBg: "border-indigo-200/80 bg-white/80 text-indigo-700",
    dot: "bg-indigo-500",
  },
  purple: {
    card: "glass-tint-purple",
    iconBg: "border-purple-200/80 bg-white/80 text-purple-700",
    dot: "bg-purple-500",
  },
  emerald: {
    card: "glass-tint-emerald",
    iconBg: "border-emerald-200/80 bg-white/80 text-emerald-700",
    dot: "bg-emerald-500",
  },
};

const CONCEPT_THEMES: Record<ConceptWork["accent"], { card: string; badge: string }> = {
  sky: {
    card: "glass-tint-sky",
    badge: "border-sky-300/80 bg-white/92 text-sky-900",
  },
  indigo: {
    card: "glass-tint-indigo",
    badge: "border-indigo-300/80 bg-white/92 text-indigo-900",
  },
  purple: {
    card: "glass-tint-purple",
    badge: "border-purple-300/80 bg-white/92 text-purple-900",
  },
};

const AUDIENCE_ICONS = [Building2, Rocket, Palette, Laptop, Briefcase];

export function FreelanceStudio({ onSwitchToPortfolio }: { onSwitchToPortfolio: () => void }) {
  const [activeConcept, setActiveConcept] = useState<ConceptWork | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Business Website");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    projectType: string;
    message: string;
    mailtoHref: string;
  } | null>(null);

  const handleEnquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError("Please fill in your name, email and a short note about your project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address so I can reply.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Made by Sneha — ${projectType} Enquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Hi Sneha,\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\nProject Type: ${projectType}\n\nProject Details:\n${trimmedMsg}\n\nLooking forward to connecting!`,
    );
    const mailtoHref = `mailto:${RESUME_DATA.email}?subject=${subject}&body=${body}`;

    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      message: trimmedMsg,
      mailtoHref,
    });
  };

  const prefillFromConcept = (concept: ConceptWork) => {
    setActiveConcept(null);
    const map: Record<string, string> = {
      "Boutique Business Website": "Business Website",
      "Creator Portfolio": "Personal Portfolio",
      "Startup Landing Page": "Startup Landing Page",
    };
    setProjectType(map[concept.category] ?? "Business Website");
    setMessage((prev) =>
      prev.trim()
        ? prev
        : `Hi Sneha, I loved the "${concept.title}" concept and would like to discuss something similar.`,
    );
    requestAnimationFrame(() => {
      document.getElementById("studio-contact")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <main className="relative z-10">
      {/* 1. Studio Hero */}
      <section id="studio-top" className="relative pb-5 pt-[6.5rem] sm:pb-8 sm:pt-[7rem] md:pb-12 lg:pt-28">
        <Container className="grid items-center gap-4 sm:gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="relative z-10 min-w-0">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-indigo-300/60 bg-gradient-to-r from-sky-100/75 via-white/65 to-indigo-100/65 px-2.5 py-1 text-[11px] font-semibold leading-tight text-indigo-950 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(45,65,95,0.06)] backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-sm">
              <Sparkles size={12} className="shrink-0 text-indigo-600 sm:h-3.5 sm:w-3.5" aria-hidden />
              <span className="truncate">Made by Sneha · Freelance Web Studio</span>
            </div>

            <h1 className="mt-2.5 text-[1.95rem] font-bold leading-[1.06] tracking-[-0.035em] text-foreground sm:mt-5 sm:text-5xl md:text-[3.35rem]">
              Your idea deserves a website that feels like you.
            </h1>

            <p className="mt-2 max-w-xl text-[0.9rem] leading-snug text-muted-foreground sm:mt-4 sm:text-lg sm:leading-relaxed">
              I design and build modern websites and digital experiences for businesses, creators and ambitious ideas.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a href="#studio-contact" className="btn btn-solid group col-span-2 w-full sm:col-span-1 sm:w-auto">
                Start a Project
                <ArrowRight size={15} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#studio-work"
                className="btn btn-glass group col-span-2 w-full border-sky-200/70 bg-white/65 hover:bg-sky-50/80 sm:col-span-1 sm:w-auto"
              >
                Explore Concept Work
                <ArrowDown size={14} className="shrink-0 text-sky-600 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Studio Snapshot Glass Card */}
          <div className="relative min-w-0">
            <img
              src={glassForm}
              alt=""
              aria-hidden
              width={1024}
              height={1024}
              className="pointer-events-none absolute -right-3 -top-12 w-[48%] max-w-[180px] mix-blend-multiply opacity-35 [mask-image:radial-gradient(circle,black_46%,transparent_72%)] sm:-right-8 sm:-top-14 sm:w-[90%] sm:max-w-[440px] sm:opacity-65 lg:-right-10 lg:-top-16 lg:w-[110%] lg:max-w-none lg:opacity-85"
            />

            <div className="glass-tint-indigo glass-edge relative rounded-2xl p-3.5 shadow-lg backdrop-blur-xl sm:mt-6 sm:rounded-3xl sm:p-6 sm:shadow-xl sm:backdrop-blur-2xl">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
              />
              <div className="flex items-center justify-between gap-2 border-b border-indigo-200/45 pb-2.5 sm:pb-3.5">
                <span className="eyebrow flex items-center gap-1.5 text-[10.5px] font-bold text-indigo-800 sm:text-[0.8125rem]">
                  <Sparkles size={12} className="shrink-0 text-indigo-600" /> Studio Approach
                </span>
                <span className="shrink-0 rounded-full border border-emerald-300/70 bg-emerald-100/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-900 sm:px-2.5 sm:text-xs">
                  Open for projects
                </span>
              </div>

              <dl className="grid grid-cols-3 gap-1.5 py-2.5 sm:gap-2.5 sm:py-4">
                {[
                  { v: "4", l: "Services" },
                  { v: "3", l: "Concepts" },
                  { v: "5", l: "Steps" },
                ].map((item) => (
                  <div
                    key={item.l}
                    className="min-w-0 rounded-xl border border-indigo-200/45 bg-gradient-to-br from-white/75 to-sky-100/45 px-1.5 py-2 text-center shadow-2xs sm:rounded-2xl sm:p-2.5"
                  >
                    <dd className="text-lg font-bold leading-tight tabular-nums text-foreground sm:text-3xl">{item.v}</dd>
                    <dt className="meta mt-0.5 truncate text-[10.5px] font-semibold text-indigo-900/80 sm:text-xs">{item.l}</dt>
                  </div>
                ))}
              </dl>

              <p className="rounded-xl border border-white/60 bg-white/55 px-3 py-2 text-[11.5px] leading-snug text-foreground/80 shadow-2xs sm:px-3.5 sm:py-2.5 sm:text-sm">
                Thoughtful design meets AI-assisted building — fast, clean, responsive sites tailored to your voice.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Services */}
      <section id="studio-services" aria-labelledby="studio-services-title" className="relative py-6 sm:py-8 md:py-12">
        <Container>
          <SectionHead
            id="studio-services"
            eyebrow="Services"
            title="What I build"
            intro="Flexible web design and build support shaped around your goals — from a crisp one-page launch to a full portfolio."
          />

          <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
            {STUDIO_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const theme = SERVICE_THEMES[service.accent];
              return (
                <article
                  key={service.id}
                  className={`${theme.card} glass-edge flex flex-col rounded-2xl p-3.5 shadow-md backdrop-blur-xl sm:rounded-3xl sm:p-6`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-2xs sm:h-11 sm:w-11 sm:rounded-2xl ${theme.iconBg}`}
                    >
                      <Icon size={18} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[0.975rem] font-bold tracking-tight text-foreground sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground sm:mt-1.5 sm:text-[0.9375rem] sm:leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5 border-t border-white/50 pt-2.5 sm:mt-4 sm:gap-2 sm:pt-3.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/65 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-foreground/85 sm:text-xs"
                      >
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Featured Concept Work */}
      <section id="studio-work" aria-labelledby="studio-work-title" className="relative py-6 sm:py-8 md:py-12">
        <Container>
          <SectionHead
            id="studio-work"
            eyebrow="Featured Work"
            title="Concept showcases"
            intro="Three self-initiated concept projects illustrating how I approach business sites, creator portfolios and startup launches."
            action={
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/75 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-sky-900 shadow-2xs backdrop-blur-sm sm:px-3 sm:text-xs">
                Self-initiated concepts · No mock clients
              </span>
            }
          />

          <div className="mt-4 grid gap-3 sm:mt-6 md:grid-cols-3 md:gap-4">
            {CONCEPT_WORKS.map((work) => {
              const theme = CONCEPT_THEMES[work.accent];
              return (
                <article
                  key={work.id}
                  className={`${theme.card} glass-edge flex flex-col overflow-hidden rounded-2xl shadow-md backdrop-blur-xl sm:rounded-3xl`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveConcept(work)}
                    className="group relative block aspect-[16/9] max-h-[175px] w-full overflow-hidden border-b border-white/50 bg-white/40 text-left sm:max-h-none"
                    aria-label={`View concept details for ${work.title}`}
                  >
                    <img
                      src={work.image}
                      alt={work.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide shadow-sm backdrop-blur-md sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10.5px] ${theme.badge}`}
                    >
                      {work.label}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-800/85">
                      {work.category}
                    </p>
                    <h3 className="mt-1 text-[0.975rem] font-bold leading-snug tracking-tight text-foreground sm:text-lg">
                      {work.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-snug text-muted-foreground sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
                      {work.shortDesc}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {work.tools.slice(0, 3).map((tool) => (
                        <Chip key={tool}>{tool}</Chip>
                      ))}
                      {work.tools.length > 3 && (
                        <span className="inline-flex items-center rounded-full bg-white/50 px-2 py-1 text-[11px] font-semibold text-muted-foreground">
                          +{work.tools.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 flex items-center gap-2 pt-1 sm:mt-auto sm:pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveConcept(work)}
                        className="btn btn-solid min-h-[36px] flex-1 px-3 text-xs sm:min-h-0 sm:btn-sm sm:flex-none"
                      >
                        <Eye size={13} className="shrink-0" /> View Concept
                      </button>
                      <button
                        type="button"
                        onClick={() => prefillFromConcept(work)}
                        className="btn btn-glass min-h-[36px] shrink-0 border-sky-200/75 bg-white/75 px-3 text-xs font-semibold text-sky-950 hover:bg-white sm:min-h-0 sm:btn-sm"
                      >
                        Request similar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Who I Work With */}
      <section id="studio-audience" aria-labelledby="studio-audience-title" className="relative py-6 sm:py-8 md:py-10">
        <Container>
          <div className="glass-tint-sky glass-edge relative rounded-2xl p-4 shadow-md backdrop-blur-xl sm:rounded-3xl sm:p-6 md:p-8">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-[0.7rem] text-sky-800 sm:text-[0.8125rem]">Who I Work With</p>
                <h2 id="studio-audience-title" className="mt-1 text-[1.35rem] font-bold tracking-tight text-foreground sm:text-3xl">
                  Built for people with something to share
                </h2>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-sky-900/80">
                <Users size={14} className="text-sky-600" aria-hidden /> Collaborative &amp; transparent
              </span>
            </div>

            <div className="mt-3.5 grid gap-2 sm:mt-5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
              {AUDIENCE_GROUPS.map((group, idx) => {
                const Icon = AUDIENCE_ICONS[idx % AUDIENCE_ICONS.length];
                return (
                  <div
                    key={group.title}
                    className="rounded-xl border border-white/65 bg-white/60 p-3 shadow-2xs backdrop-blur-md sm:rounded-2xl sm:p-3.5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-200/75 bg-sky-50 text-sky-700">
                      <Icon size={15} aria-hidden />
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-foreground">{group.title}</h3>
                    <p className="mt-1 text-[0.78rem] leading-snug text-muted-foreground sm:text-xs sm:leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. My Process */}
      <section id="studio-process" aria-labelledby="studio-process-title" className="relative py-6 sm:py-8 md:py-12">
        <Container>
          <SectionHead
            id="studio-process"
            eyebrow="My Process"
            title="Discover → Plan → Design → Build → Launch"
            intro="A straightforward five-step workflow so you always know what is happening next."
          />

          <ol className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
            {STUDIO_PROCESS.map((item, idx) => (
              <li
                key={item.step}
                className="glass-liquid-card relative flex items-start gap-3 rounded-2xl border border-sky-200/60 bg-white/55 p-3.5 backdrop-blur-xl sm:flex-col sm:gap-2 sm:rounded-3xl sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-300/70 bg-gradient-to-br from-sky-100 to-indigo-100 text-xs font-bold tabular-nums text-sky-950 shadow-2xs">
                    {item.step}
                  </span>
                  {idx < STUDIO_PROCESS.length - 1 && (
                    <ArrowRight size={14} className="hidden text-sky-500/70 lg:block" aria-hidden />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[0.95rem] font-bold text-foreground sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground sm:mt-1 sm:text-xs sm:leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 6. About Made by Sneha */}
      <section id="studio-about" aria-labelledby="studio-about-title" className="relative py-6 sm:py-8 md:py-10">
        <Container>
          <div className="glass-tint-indigo glass-edge relative grid gap-4 rounded-2xl p-4 shadow-md backdrop-blur-xl sm:gap-6 sm:rounded-3xl sm:p-6 md:grid-cols-[1.2fr_1fr] md:p-8">
            <div className="min-w-0">
              <p className="eyebrow text-[0.7rem] text-indigo-800 sm:text-[0.8125rem]">About Made by Sneha</p>
              <h2 id="studio-about-title" className="mt-1 text-[1.35rem] font-bold tracking-tight text-foreground sm:text-3xl">
                Hi, I'm Sneha Maurya
              </h2>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-foreground/85 sm:mt-3 sm:text-[0.95rem]">
                I'm an MCA final-year student, AI website creator, vibe coder and UI/UX enthusiast who enjoys turning
                rough ideas into clean, approachable digital experiences. Made by Sneha is where I combine design
                thinking with modern AI-assisted development to help ideas show up thoughtfully on the web.
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-5">
                <button
                  type="button"
                  onClick={onSwitchToPortfolio}
                  className="btn btn-glass btn-sm border-indigo-200/80 bg-white/75 text-indigo-950 hover:bg-white"
                >
                  View Personal Portfolio &amp; CV
                  <ArrowUpRight size={13} className="shrink-0 text-indigo-600" />
                </button>
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-white/65 bg-white/55 p-3.5 shadow-2xs sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-900/80">
                Tools I build with
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
                {STUDIO_TOOLS.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-full border border-indigo-200/65 bg-white/80 py-1 pl-1.5 pr-3 text-xs font-semibold text-foreground shadow-2xs"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 shadow-2xs">
                      <BrandLogo name={tool.brand} />
                    </span>
                    {tool.name}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11.5px] leading-snug text-muted-foreground sm:text-xs">
                Every site is designed to stay lightweight, readable and responsive from compact phones to wide desktops.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Contact / Start a Project */}
      <section id="studio-contact" aria-labelledby="studio-contact-title" className="relative pb-6 pt-6 sm:pb-8 sm:pt-8 md:pt-12">
        <Container>
          <div className="glass-edge relative grid gap-5 rounded-2xl border border-sky-300/60 bg-gradient-to-br from-sky-50/75 via-white/55 to-indigo-50/60 p-4 shadow-lg backdrop-blur-2xl sm:gap-8 sm:rounded-3xl sm:p-8 sm:shadow-xl md:grid-cols-[0.95fr_1.05fr] md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />

            <div className="min-w-0">
              <p className="eyebrow text-[0.7rem] font-bold text-sky-800 sm:text-[0.8125rem]">Start a Project</p>
              <h2 id="studio-contact-title" className="mt-1 text-[1.4rem] font-bold tracking-tight text-foreground sm:mt-2 sm:text-3xl md:text-[2.25rem]">
                Have an idea in mind? Let's shape it together.
              </h2>
              <p className="mt-1.5 text-[0.83rem] leading-snug text-muted-foreground sm:mt-3 sm:text-base sm:leading-relaxed">
                Share a quick outline of what you're building — a business site, portfolio, landing page or concept prototype — and I'll reply with thoughtful next steps.
              </p>

              <ul className="mt-4 space-y-2 sm:mt-6">
                {[
                  { href: `mailto:${RESUME_DATA.email}`, label: "Email", value: RESUME_DATA.email, icon: Mail },
                  { href: RESUME_DATA.linkedinUrl, label: "LinkedIn", value: "sneha-maurya", icon: Linkedin },
                  { href: RESUME_DATA.githubUrl, label: "GitHub", value: "snehamaurya12200-design", icon: Github },
                ].map(({ href, label, value, icon: Icon }) => (
                  <li key={href} className="min-w-0">
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group flex items-center gap-2.5 rounded-xl border border-sky-200/65 bg-white/65 p-2.5 transition-colors hover:bg-white sm:rounded-2xl sm:p-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-200/70 bg-sky-50 text-sky-700 sm:h-9 sm:w-9">
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
                        <span className="block truncate text-[0.8125rem] font-semibold text-foreground sm:text-sm">{value}</span>
                      </span>
                      <ArrowUpRight size={15} className="shrink-0 text-muted-foreground group-hover:text-foreground" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Enquiry Form */}
            <div className="min-w-0 rounded-2xl border border-white/75 bg-white/75 p-4 shadow-sm backdrop-blur-md sm:p-6">
              {submitted ? (
                <div className="flex h-full flex-col justify-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <CheckCircle2 size={22} />
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-foreground">Enquiry ready to send</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Thanks, <span className="font-semibold text-foreground">{submitted.name}</span>. Your brief for a{" "}
                    <span className="font-semibold text-foreground">{submitted.projectType}</span> is prepared — click
                    below to open it in your email app and send directly to Sneha.
                  </p>
                  <div className="mt-4 rounded-xl border border-sky-200/60 bg-sky-50/60 p-3 text-xs leading-relaxed text-foreground/85">
                    <p className="font-semibold text-sky-950">{submitted.projectType}</p>
                    <p className="mt-1 whitespace-pre-wrap">{submitted.message}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={submitted.mailtoHref} className="btn btn-solid flex-1 sm:flex-none">
                      <Mail size={15} /> Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="btn btn-glass border-sky-200/75 bg-white/80 text-foreground"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="studio-name" className="block text-xs font-semibold text-foreground/85">
                        Your name
                      </label>
                      <input
                        id="studio-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Sharma"
                        className="mt-1 w-full rounded-xl border border-sky-200/80 bg-white/90 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                    <div>
                      <label htmlFor="studio-email" className="block text-xs font-semibold text-foreground/85">
                        Email address
                      </label>
                      <input
                        id="studio-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-sky-200/80 bg-white/90 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="studio-type" className="block text-xs font-semibold text-foreground/85">
                      What are you looking to build?
                    </label>
                    <select
                      id="studio-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sky-200/80 bg-white/90 px-3 py-2 text-sm text-foreground focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option>Business Website</option>
                      <option>Personal Portfolio</option>
                      <option>Startup Landing Page</option>
                      <option>AI-Powered Web Experience</option>
                      <option>Something Else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="studio-message" className="block text-xs font-semibold text-foreground/85">
                      Tell me about your idea
                    </label>
                    <textarea
                      id="studio-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="A short description, goals, or preferred timeline..."
                      className="mt-1 w-full resize-none rounded-xl border border-sky-200/80 bg-white/90 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-800">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn btn-solid w-full">
                    <Send size={14} className="shrink-0" /> Start a Project
                  </button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Prepares an email directly to {RESUME_DATA.email} — usually replies within ~24h.
                  </p>
                </form>
              )}
            </div>
          </div>

          <footer className="meta mt-4 flex flex-col items-center gap-2 border-t border-sky-200/40 pt-3.5 text-center sm:mt-7 sm:flex-row sm:justify-between sm:gap-3 sm:pt-5 sm:text-left">
            <p className="text-[11.5px] font-medium sm:text-sm">
              © {new Date().getFullYear()} Made by Sneha · Freelance Web Studio
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={onSwitchToPortfolio}
                className="inline-flex min-h-[36px] items-center rounded-full border border-sky-200/60 bg-white/65 px-3.5 text-xs font-semibold text-foreground/85 shadow-2xs transition-colors hover:bg-white hover:text-foreground sm:min-h-0 sm:px-3 sm:py-1"
              >
                Personal Portfolio
              </button>
              <a
                href="#studio-top"
                className="inline-flex min-h-[36px] items-center rounded-full border border-sky-200/60 bg-white/65 px-3.5 text-xs font-semibold text-foreground/85 shadow-2xs transition-colors hover:bg-white hover:text-foreground sm:min-h-0 sm:px-3 sm:py-1"
              >
                Back to top ↑
              </a>
            </div>
          </footer>
        </Container>
      </section>

      {/* Concept Project Detail Modal */}
      <Dialog open={!!activeConcept} onOpenChange={(open) => !open && setActiveConcept(null)}>
        <DialogContent className="glass-panel glass-edge max-h-[90dvh] w-[calc(100%-1rem)] max-w-3xl gap-0 overflow-y-auto rounded-2xl border border-white/80 bg-white/95 p-0 shadow-2xl backdrop-blur-3xl sm:w-[calc(100%-2rem)] sm:rounded-3xl">
          {activeConcept && (
            <div>
              <div className="p-4 pr-14 sm:p-6 sm:pr-16 md:p-8 md:pr-16">
                <DialogHeader className="space-y-0 text-left">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-sky-300 bg-sky-100/90 px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-sky-950 sm:text-xs">
                      {activeConcept.label}
                    </span>
                    <span className="eyebrow text-[11px] sm:text-xs">{activeConcept.category}</span>
                  </div>
                  <DialogTitle className="mt-1 text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl md:text-3xl">
                    {activeConcept.title}
                  </DialogTitle>
                  <DialogDescription className="mt-2 text-[0.875rem] leading-relaxed text-foreground/80 sm:text-[0.95rem]">
                    {activeConcept.fullDesc}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4 flex flex-col gap-1.5 rounded-2xl border border-sky-200/60 bg-sky-50/60 p-3 text-xs sm:flex-row sm:flex-wrap sm:gap-x-6 sm:p-3.5 sm:text-sm">
                  <p>
                    <span className="font-medium text-muted-foreground">Ideal for: </span>
                    <span className="font-semibold text-foreground">{activeConcept.idealFor}</span>
                  </p>
                  <p>
                    <span className="font-medium text-muted-foreground">Timeline: </span>
                    <span className="font-semibold text-foreground">{activeConcept.timeline}</span>
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-6 md:px-8">
                <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-1.5 shadow-inner">
                  <img
                    src={activeConcept.image}
                    alt={activeConcept.imageAlt}
                    className="aspect-[16/9] w-full rounded-xl border border-border/40 object-cover object-top"
                  />
                </div>
              </div>

              <div className="space-y-4 px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-5 md:px-8">
                <div>
                  <h4 className="eyebrow text-[11px] text-sky-800">Design Goals</h4>
                  <ul className="mt-2 space-y-1.5">
                    {activeConcept.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2 text-sm leading-snug text-foreground/85">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" aria-hidden />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="eyebrow text-[11px] text-sky-800">Deliverables</h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeConcept.deliverables.map((d) => (
                        <Chip key={d}>{d}</Chip>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="eyebrow text-[11px] text-sky-800">Tools Used</h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeConcept.tools.map((t) => (
                        <Chip key={t} strong>{t}</Chip>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-sky-200/50 pt-4">
                  <button
                    type="button"
                    onClick={() => prefillFromConcept(activeConcept)}
                    className="btn btn-solid flex-1 sm:flex-none"
                  >
                    <ArrowRight size={14} /> Build something similar
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveConcept(null)}
                    className="btn btn-glass border-sky-200/70 bg-white/80"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
