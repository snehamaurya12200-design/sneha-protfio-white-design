import { BrandLogo } from "@/data/skillIcons";
import { Container } from "./Section";

/** Mirrors the exact skills listed in the portfolio, with full colorful brand logos. */
type Skill = {
  name: string;
  brand: string;
  glowColor?: string;
};

const GROUPS: { title: string; subtitle: string; items: Skill[] }[] = [
  {
    title: "Design",
    subtitle: "Interface, interaction & product thinking",
    items: [
      { name: "Figma", brand: "figma", glowColor: "group-hover:border-purple-300/60 group-hover:shadow-[0_8px_20px_rgba(162,89,255,0.15)]" },
      { name: "UI/UX Design", brand: "uiux", glowColor: "group-hover:border-pink-300/60 group-hover:shadow-[0_8px_20px_rgba(236,72,153,0.15)]" },
      { name: "Product Design", brand: "productdesign", glowColor: "group-hover:border-blue-300/60 group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.15)]" },
      { name: "User Flows", brand: "userflows", glowColor: "group-hover:border-teal-300/60 group-hover:shadow-[0_8px_20px_rgba(20,184,166,0.15)]" },
      { name: "Accessibility", brand: "accessibility", glowColor: "group-hover:border-sky-300/60 group-hover:shadow-[0_8px_20px_rgba(6,182,212,0.15)]" },
    ],
  },
  {
    title: "AI & Context",
    subtitle: "Multimodal models, prompt & context engineering",
    items: [
      { name: "Gemini API", brand: "googlegemini", glowColor: "group-hover:border-indigo-300/60 group-hover:shadow-[0_8px_20px_rgba(124,92,252,0.18)]" },
      { name: "Prompt Engineering", brand: "promptengineering", glowColor: "group-hover:border-amber-300/60 group-hover:shadow-[0_8px_20px_rgba(245,158,11,0.18)]" },
      { name: "Context Engineering", brand: "contextengineering", glowColor: "group-hover:border-purple-300/60 group-hover:shadow-[0_8px_20px_rgba(168,85,247,0.18)]" },
    ],
  },
  {
    title: "Web & Build",
    subtitle: "Frontend, dynamic backend & cloud deployment",
    items: [
      { name: "HTML", brand: "html5", glowColor: "group-hover:border-orange-300/60 group-hover:shadow-[0_8px_20px_rgba(227,79,38,0.15)]" },
      { name: "CSS", brand: "css", glowColor: "group-hover:border-blue-300/60 group-hover:shadow-[0_8px_20px_rgba(21,114,182,0.15)]" },
      { name: "JavaScript", brand: "javascript", glowColor: "group-hover:border-amber-300/60 group-hover:shadow-[0_8px_20px_rgba(247,223,30,0.18)]" },
      { name: "TypeScript", brand: "typescript", glowColor: "group-hover:border-blue-300/60 group-hover:shadow-[0_8px_20px_rgba(49,120,198,0.18)]" },
      { name: "React", brand: "react", glowColor: "group-hover:border-cyan-300/60 group-hover:shadow-[0_8px_20px_rgba(0,216,255,0.18)]" },
      { name: "Tailwind CSS", brand: "tailwindcss", glowColor: "group-hover:border-sky-300/60 group-hover:shadow-[0_8px_20px_rgba(56,189,248,0.18)]" },
      { name: "PHP", brand: "php", glowColor: "group-hover:border-indigo-300/60 group-hover:shadow-[0_8px_20px_rgba(79,91,147,0.18)]" },
      { name: "Vercel", brand: "vercel", glowColor: "group-hover:border-slate-400/60 group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]" },
      { name: "Netlify", brand: "netlify", glowColor: "group-hover:border-teal-300/60 group-hover:shadow-[0_8px_20px_rgba(0,199,183,0.18)]" },
      { name: "Git", brand: "git", glowColor: "group-hover:border-orange-300/60 group-hover:shadow-[0_8px_20px_rgba(240,80,50,0.15)]" },
      { name: "GitHub", brand: "github", glowColor: "group-hover:border-indigo-300/60 group-hover:shadow-[0_8px_20px_rgba(79,70,229,0.15)]" },
    ],
  },
  {
    title: "Programming & CS",
    subtitle: "Core software, databases, DSA & data analytics",
    items: [
      { name: "Python", brand: "python", glowColor: "group-hover:border-blue-300/60 group-hover:shadow-[0_8px_20px_rgba(55,118,171,0.18)]" },
      { name: "C", brand: "c", glowColor: "group-hover:border-sky-300/60 group-hover:shadow-[0_8px_20px_rgba(0,89,156,0.15)]" },
      { name: "C++", brand: "cplusplus", glowColor: "group-hover:border-indigo-300/60 group-hover:shadow-[0_8px_20px_rgba(0,68,130,0.15)]" },
      { name: "C#", brand: "csharp", glowColor: "group-hover:border-purple-300/60 group-hover:shadow-[0_8px_20px_rgba(155,73,147,0.18)]" },
      { name: "Java", brand: "openjdk", glowColor: "group-hover:border-orange-300/60 group-hover:shadow-[0_8px_20px_rgba(231,111,0,0.18)]" },
      { name: "R", brand: "r", glowColor: "group-hover:border-blue-300/60 group-hover:shadow-[0_8px_20px_rgba(39,109,195,0.18)]" },
      { name: "SQL", brand: "sql", glowColor: "group-hover:border-teal-300/60 group-hover:shadow-[0_8px_20px_rgba(0,117,143,0.18)]" },
      { name: "DBMS", brand: "dbms", glowColor: "group-hover:border-emerald-300/60 group-hover:shadow-[0_8px_20px_rgba(5,150,105,0.18)]" },
      { name: "DSA", brand: "dsa", glowColor: "group-hover:border-cyan-300/60 group-hover:shadow-[0_8px_20px_rgba(8,145,178,0.18)]" },
    ],
  },
];

const CATEGORY_THEMES: Record<string, {
  headerColor: string;
  groupBg: string;
  cardBg: string;
  badgeBg: string;
}> = {
  Design: {
    headerColor: "text-purple-900",
    groupBg: "bg-gradient-to-r from-purple-50/40 via-white/20 to-pink-50/30 border-purple-200/40",
    cardBg: "bg-gradient-to-br from-purple-50/60 via-white/40 to-pink-50/40 border-purple-200/60 hover:border-purple-300/90 hover:shadow-[0_8px_20px_rgba(168,85,247,0.12)]",
    badgeBg: "bg-white/80 border-purple-200/70 shadow-xs",
  },
  "AI & Context": {
    headerColor: "text-indigo-900",
    groupBg: "bg-gradient-to-r from-indigo-50/40 via-white/20 to-sky-50/30 border-indigo-200/40",
    cardBg: "bg-gradient-to-br from-indigo-50/60 via-white/40 to-sky-50/40 border-indigo-200/60 hover:border-indigo-300/90 hover:shadow-[0_8px_20px_rgba(99,102,241,0.12)]",
    badgeBg: "bg-white/80 border-indigo-200/70 shadow-xs",
  },
  "Web & Build": {
    headerColor: "text-sky-900",
    groupBg: "bg-gradient-to-r from-sky-50/40 via-white/20 to-cyan-50/30 border-sky-200/40",
    cardBg: "bg-gradient-to-br from-sky-50/60 via-white/40 to-cyan-50/40 border-sky-200/60 hover:border-sky-300/90 hover:shadow-[0_8px_20px_rgba(14,165,233,0.12)]",
    badgeBg: "bg-white/80 border-sky-200/70 shadow-xs",
  },
  "Programming & CS": {
    headerColor: "text-teal-900",
    groupBg: "bg-gradient-to-r from-teal-50/40 via-white/20 to-emerald-50/30 border-teal-200/40",
    cardBg: "bg-gradient-to-br from-teal-50/60 via-white/40 to-emerald-50/40 border-teal-200/60 hover:border-teal-300/90 hover:shadow-[0_8px_20px_rgba(20,184,166,0.12)]",
    badgeBg: "bg-white/80 border-teal-200/70 shadow-xs",
  },
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-8 md:py-12">
      <Container>
        <p className="eyebrow font-bold">Toolkit & Craft</p>
        <h2 id="skills-title" className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-[2.25rem]">
          Skills & tools
        </h2>
        <p className="mt-1.5 max-w-xl text-base text-muted-foreground sm:text-lg">
          Core toolchain across interaction design, generative AI & context engineering, dynamic web development, databases, and computation.
        </p>

        {/* Liquid Glass Main Panel - Light Sky Luminous Tint */}
        <div className="glass-tint-sky glass-edge relative mt-6 space-y-4 rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl backdrop-blur-2xl">
          {/* Fine luminous reflection along the upper edge */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
          />

          {GROUPS.map((g) => {
            const theme = CATEGORY_THEMES[g.title] ?? CATEGORY_THEMES["Web & Build"];
            return (
              <div
                key={g.title}
                className={`grid gap-3.5 rounded-2xl border p-3.5 sm:p-5 md:grid-cols-[11rem_1fr] md:items-center shadow-xs backdrop-blur-md ${theme.groupBg}`}
              >
                {/* Category label & summary */}
                <div>
                  <h3 className={`text-sm font-bold uppercase tracking-wider ${theme.headerColor}`}>
                    {g.title}
                  </h3>
                  <p className="meta mt-0.5 text-xs sm:text-[0.8125rem] font-medium leading-snug text-foreground/70">
                    {g.subtitle}
                  </p>
                </div>

                {/* Liquid Glass Skills Grid with Light Colored Boxes and Authentic Brand Logos */}
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <div
                        tabIndex={0}
                        className={`group relative flex items-center gap-2.5 rounded-2xl border p-2 shadow-2xs transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 backdrop-blur-md ${theme.cardBg}`}
                      >
                        {/* Translucent Light Glass Pedestal for Logo */}
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border p-1.5 transition-transform duration-200 group-hover:scale-110 ${theme.badgeBg}`}>
                          <BrandLogo name={s.brand} />
                        </div>

                        {/* Tool / Skill Label */}
                        <span className="truncate text-xs font-bold text-foreground sm:text-[0.8125rem]">
                          {s.name}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
