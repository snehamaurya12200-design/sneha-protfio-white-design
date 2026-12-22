import conceptBoutique from "@/assets/images/concept_boutique_site_1797738680146.jpg";
import conceptCreator from "@/assets/images/concept_creator_portfolio_1797738683541.jpg";
import conceptStartup from "@/assets/images/concept_startup_landing_1797738684093.jpg";

export type StudioService = {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  accent: "sky" | "indigo" | "purple" | "emerald";
};

export type ConceptWork = {
  id: string;
  label: "CONCEPT PROJECT";
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  idealFor: string;
  timeline: string;
  goals: string[];
  deliverables: string[];
  tools: string[];
  accent: "sky" | "indigo" | "purple";
};

export type AudienceGroup = {
  title: string;
  description: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  summary: string;
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    summary:
      "Clear, trustworthy websites that help small businesses present their offerings, build credibility and convert visitors into enquiries.",
    deliverables: ["Custom responsive layout", "Service & about pages", "Contact & enquiry flow"],
    accent: "sky",
  },
  {
    id: "personal-portfolios",
    title: "Personal Portfolios",
    summary:
      "Distinctive portfolios tailored for creators, designers, developers and professionals who want their work to stand out with clarity.",
    deliverables: ["Curated case-study layout", "Personal brand direction", "Mobile-ready showcase"],
    accent: "indigo",
  },
  {
    id: "startup-landing-pages",
    title: "Startup Landing Pages",
    summary:
      "Focused product launch pages engineered to communicate value quickly, guide attention and drive sign-ups or waitlist interest.",
    deliverables: ["Conversion-first hierarchy", "Interactive sections", "Fast edge deployment"],
    accent: "purple",
  },
  {
    id: "ai-powered-experiences",
    title: "AI-Powered Web Experiences",
    summary:
      "Modern interactive prototypes and AI-assisted web experiences that turn early concepts into clickable, shareable realities.",
    deliverables: ["Rapid UI prototyping", "Smart interactive flows", "Clean frontend handoff"],
    accent: "emerald",
  },
];

export const CONCEPT_WORKS: ConceptWork[] = [
  {
    id: "boutique-concept",
    label: "CONCEPT PROJECT",
    category: "Boutique Business Website",
    title: "Mitti & Bloom — Artisan Studio Concept",
    shortDesc:
      "An editorial storefront concept designed for an independent ceramics and botanical candle brand, balancing calm visual storytelling with easy product discovery.",
    fullDesc:
      "Self-initiated design concept demonstrating how a small boutique business can elevate its online presence. The layout pairs soft natural photography, clear category navigation and approachable product cards so visitors can browse collections and reach out for custom orders effortlessly on mobile or desktop.",
    image: conceptBoutique,
    imageAlt: "Concept boutique business website preview for a ceramics and candle studio",
    idealFor: "Independent boutiques, studios, cafés & local brands",
    timeline: "Typical scope: 1–2 weeks",
    goals: [
      "Replace cluttered catalog grids with calm, breathable visual hierarchy.",
      "Make collection browsing and enquiry triggers obvious within the first screen on mobile.",
      "Highlight craft story and product details without overwhelming shoppers.",
    ],
    deliverables: ["Visual direction", "Home & collection layout", "Mobile-responsive build", "Enquiry flow"],
    tools: ["Figma", "Canva", "Lovable", "Vercel"],
    accent: "sky",
  },
  {
    id: "creator-concept",
    label: "CONCEPT PROJECT",
    category: "Creator Portfolio",
    title: "Rhea Kapoor — Visual Direction Concept",
    shortDesc:
      "A gallery-first portfolio concept tailored for a creative director and photographer, putting curated visuals and clear project context front and center.",
    fullDesc:
      "Self-initiated portfolio concept created to explore how visual creators can balance expressive typography with effortless readability. Case-study tiles lead directly into clean project breakdowns, while a lightweight navigation keeps booking and collaboration one tap away.",
    image: conceptCreator,
    imageAlt: "Concept personal portfolio website preview for a visual creator and photographer",
    idealFor: "Photographers, designers, writers & solo creators",
    timeline: "Typical scope: 1 week",
    goals: [
      "Keep imagery crisp and unobstructed across phones, tablets and wide screens.",
      "Structure bio, selected projects and booking CTA in a fast scannable flow.",
      "Create a refined aesthetic that adapts gracefully to future project updates.",
    ],
    deliverables: ["Portfolio architecture", "Case-study template", "Typography system", "Live deployment"],
    tools: ["Figma", "Google AI Studio", "GitHub", "Vercel"],
    accent: "indigo",
  },
  {
    id: "startup-concept",
    label: "CONCEPT PROJECT",
    category: "Startup Landing Page",
    title: "ClarityOS — SaaS Launch Concept",
    shortDesc:
      "A crisp, light-mode landing page concept for an early-stage productivity startup, designed to turn complex features into an immediate value story.",
    fullDesc:
      "Self-initiated startup launch concept showcasing a translucent, modern interface language built for trust and comprehension. Clean feature breakdowns, calm product previews and direct call-to-action paths help early teams explain what they are building and collect early access enquiries.",
    image: conceptStartup,
    imageAlt: "Concept SaaS startup landing page preview featuring clean light-mode UI",
    idealFor: "Early-stage startups, indie makers & MVP launches",
    timeline: "Typical scope: 1–2 weeks",
    goals: [
      "State the core product value clearly above the fold for first-time visitors.",
      "Present workflow highlights in digestible cards instead of walls of text.",
      "Guide interested users smoothly toward a demo or waitlist form.",
    ],
    deliverables: ["Landing page strategy", "UI & interaction design", "Responsive frontend", "Vercel hosting"],
    tools: ["Figma", "Google AI Studio", "Lovable", "Vercel"],
    accent: "purple",
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    title: "Small Businesses",
    description: "Modern online storefronts and service websites that earn trust right away.",
  },
  {
    title: "Startups",
    description: "Clean MVP landing pages and product stories built to launch and iterate fast.",
  },
  {
    title: "Creators",
    description: "Editorial showcases that give visual and written work the space it deserves.",
  },
  {
    title: "Freelancers",
    description: "Focused personal websites that turn profile visits into client enquiries.",
  },
  {
    title: "Individual Professionals",
    description: "Polished digital portfolios and resume sites ready to share anywhere.",
  },
];

export const STUDIO_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary: "Understand your idea, audience, goals and what makes your project genuinely yours.",
  },
  {
    step: "02",
    title: "Plan",
    summary: "Map the page structure, clear messaging flow and essential features before designing.",
  },
  {
    step: "03",
    title: "Design",
    summary: "Craft a clean, responsive visual direction focused on clarity, polish and usability.",
  },
  {
    step: "04",
    title: "Build",
    summary: "Bring the design to life with modern AI-assisted workflows and responsive frontend code.",
  },
  {
    step: "05",
    title: "Launch",
    summary: "Test across screen sizes, refine final details and deploy smoothly so it is ready to share.",
  },
];

export const STUDIO_TOOLS = [
  { name: "Figma", brand: "figma" },
  { name: "Google AI Studio", brand: "googlegemini" },
  { name: "Lovable", brand: "lovable" },
  { name: "Canva", brand: "canva" },
  { name: "GitHub", brand: "github" },
  { name: "Vercel", brand: "vercel" },
];
