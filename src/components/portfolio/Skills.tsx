import { BrandLogo } from "@/data/skillIcons";
import { Container, SectionHead } from "./Section";

type PastelTone = "lavender" | "blue" | "mint" | "peach" | "pink";

type SkillItem = {
  name: string;
  brand: string;
  tone: PastelTone;
};

const PASTEL_BUBBLE: Record<PastelTone, string> = {
  lavender:
    "border-[#8876C8]/25 bg-[#F0EDFF] hover:border-[#8876C8]/45 hover:bg-[#E4DFFF] shadow-[0_4px_14px_-8px_rgba(136,118,200,0.35)] hover:shadow-[0_10px_22px_-10px_rgba(136,118,200,0.45)]",
  blue:
    "border-[#559CC8]/25 bg-[#E8F6FF] hover:border-[#559CC8]/45 hover:bg-[#D6EEFF] shadow-[0_4px_14px_-8px_rgba(85,156,200,0.35)] hover:shadow-[0_10px_22px_-10px_rgba(85,156,200,0.45)]",
  mint:
    "border-[#64A887]/25 bg-[#EAF7F0] hover:border-[#64A887]/45 hover:bg-[#D8F0E3] shadow-[0_4px_14px_-8px_rgba(100,168,135,0.35)] hover:shadow-[0_10px_22px_-10px_rgba(100,168,135,0.45)]",
  peach:
    "border-[#D99570]/28 bg-[#FFF1E9] hover:border-[#D99570]/48 hover:bg-[#FFE3D3] shadow-[0_4px_14px_-8px_rgba(217,149,112,0.36)] hover:shadow-[0_10px_22px_-10px_rgba(217,149,112,0.46)]",
  pink:
    "border-[#D684A4]/25 bg-[#FFF0F5] hover:border-[#D684A4]/45 hover:bg-[#FFE0EB] shadow-[0_4px_14px_-8px_rgba(214,132,164,0.35)] hover:shadow-[0_10px_22px_-10px_rgba(214,132,164,0.45)]",
};

const SKILL_BUBBLES: SkillItem[] = [
  // UI/UX & Product Design
  { name: "UI/UX Design", brand: "uiux", tone: "lavender" },
  { name: "Product Design", brand: "productdesign", tone: "blue" },
  { name: "User Flows", brand: "userflows", tone: "mint" },
  { name: "Accessibility", brand: "accessibility", tone: "pink" },
  // AI & AI Integration
  { name: "Gemini API", brand: "googlegemini", tone: "blue" },
  { name: "Google AI Studio", brand: "googlegemini", tone: "lavender" },
  { name: "Prompt Engineering", brand: "promptengineering", tone: "peach" },
  { name: "Context Engineering", brand: "contextengineering", tone: "pink" },
  // Frontend Development
  { name: "React", brand: "react", tone: "blue" },
  { name: "TypeScript", brand: "typescript", tone: "lavender" },
  { name: "JavaScript", brand: "javascript", tone: "peach" },
  { name: "Tailwind CSS", brand: "tailwindcss", tone: "mint" },
  { name: "HTML", brand: "html5", tone: "peach" },
  { name: "CSS", brand: "css", tone: "blue" },
  { name: "Vercel", brand: "vercel", tone: "lavender" },
  { name: "Netlify", brand: "netlify", tone: "mint" },
  // Creative & Design Tools
  { name: "Figma", brand: "figma", tone: "pink" },
  { name: "Canva", brand: "canva", tone: "blue" },
  { name: "Lovable", brand: "lovable", tone: "pink" },
  { name: "GitHub", brand: "github", tone: "lavender" },
];

const CORE_FOUNDATIONS: SkillItem[] = [
  { name: "Python", brand: "python", tone: "blue" },
  { name: "Java", brand: "openjdk", tone: "peach" },
  { name: "C", brand: "c", tone: "lavender" },
  { name: "C++", brand: "cplusplus", tone: "mint" },
  { name: "C#", brand: "csharp", tone: "lavender" },
  { name: "R", brand: "r", tone: "blue" },
  { name: "PHP", brand: "php", tone: "pink" },
  { name: "Git", brand: "git", tone: "peach" },
  { name: "SQL", brand: "sql", tone: "mint" },
  { name: "DBMS", brand: "dbms", tone: "blue" },
  { name: "DSA", brand: "dsa", tone: "pink" },
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative py-10 sm:py-12 md:py-14"
    >
      <Container>
        <SectionHead
          id="skills"
          eyebrow="Skills & Tools"
          title={
            <>
              Toolkit &amp;{" "}
              <span className="font-editorial font-normal text-[#6B5CA5]">
                creative stack
              </span>
            </>
          }
          intro="A compact horizontal mix of product design craft, AI workflows, and frontend tools."
        />

        {/* Horizontal Floating Pastel Skill Bubbles */}
        <ul
          aria-label="Core skills and tools"
          className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3"
        >
          {SKILL_BUBBLES.map((skill) => (
            <li key={skill.name}>
              <div
                className={`group inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-[0.8125rem] font-semibold leading-none text-[#1F2937] transition-all duration-200 ease-out hover:-translate-y-0.5 sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-4 sm:text-[0.85rem] ${PASTEL_BUBBLE[skill.tone]}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/95 p-1 shadow-[0_1px_4px_rgba(31,41,55,0.1)] transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-8 sm:p-1.5">
                  <BrandLogo name={skill.brand} />
                </span>
                <span className="whitespace-nowrap">{skill.name}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Horizontal CS Foundations Bubble Row */}
        <div className="mt-6 flex flex-col gap-3 border-t border-sky-200/55 pt-5 sm:mt-7 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 text-[0.6875rem] font-bold uppercase tracking-[0.11em] text-[#324b6b]">
            CS Foundations
          </p>
          <ul
            aria-label="Languages and computer science foundations"
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {CORE_FOUNDATIONS.map((skill) => (
              <li key={skill.name}>
                <div
                  className={`group inline-flex items-center gap-1.5 rounded-full border py-1 pl-1.5 pr-3 text-[0.76rem] font-semibold leading-none text-[#1F2937] transition-all duration-200 ease-out hover:-translate-y-0.5 sm:text-[0.79rem] ${PASTEL_BUBBLE[skill.tone]}`}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/95 p-0.5 shadow-[0_1px_3px_rgba(31,41,55,0.08)] transition-transform duration-200 group-hover:scale-105">
                    <BrandLogo name={skill.brand} />
                  </span>
                  <span className="whitespace-nowrap">{skill.name}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
