// Edit milestones here. Content taken from the original portfolio.
export interface Milestone {
  id: string;
  title: string;
  period: string;
  tag: string;
  summary: string;
  points: string[];
  link?: { label: string; href: string };
}

export const MILESTONES: Milestone[] = [
  {
    id: "foundation",
    title: "The Foundation: BBA-CA",
    period: "Foundational studies",
    tag: "Education",
    summary:
      "Started with a Bachelor of Business Administration in Computer Applications — databases, programming fundamentals and business systems.",
    points: ["Relational database modelling & SQL", "Business workflow analysis"],
  },
  {
    id: "mca",
    title: "MCA at SIEM",
    period: "2024 — 2027 (expected)",
    tag: "Current study",
    summary:
      "Pursuing a Master of Computer Applications at Sandip Institute of Engineering and Management, Nashik — software architecture, data structures and human-centred design.",
    points: ["Software engineering & system architecture", "Human-Computer Interaction principles"],
  },
  {
    id: "design",
    title: "The designer brain turns on",
    period: "Design awakening",
    tag: "UI/UX",
    summary:
      "Realised clean code is only half the job — software needs to feel clear and welcoming. Shifted focus to framing user problems before code.",
    points: ["Design systems in Figma", "Usability heuristics & accessibility"],
  },
  {
    id: "building",
    title: "The building phase",
    period: "2024 — 2025",
    tag: "Shipped projects",
    summary:
      "Turned concepts into deployed software: Your Life, In Receipts, The First Week and Mood Money.",
    points: ["Interactive React apps deployed on Vercel", "Clickable, tested prototypes"],
    link: { label: "See the projects", href: "#work" },
  },
  {
    id: "hackathon",
    title: "The hackathon chapter",
    period: "Competitive sprints",
    tag: "Awards",
    summary:
      "1st Runner-Up at NexaForge × Unstop, Top 10 Finalist (6th, 96/100) at Prompt Run 2026, Rank #28 at WebRush, and ISRO Bharatiya Antariksh Hackathon participant.",
    points: ["Problem framing under time pressure", "Shipping polished UI against the clock"],
    link: { label: "View certificates", href: "#achievements" },
  },
  {
    id: "next",
    title: "The next chapter",
    period: "In progress",
    tag: "Active concepts",
    summary:
      "Designing AccessGap (an accessibility audit pipeline) and Udyog Mitra (Hindi-first voice bookkeeping for small shopkeepers).",
    points: ["Civic and vernacular usability problems", "Multimodal AI interface research"],
  },
];
