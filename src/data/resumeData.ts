export interface ProjectResumeItem {
  id: string;
  title: string;
  roleOrContext: string;
  statusBadge: string;
  liveUrl?: string;
  githubUrl?: string;
  description: string;
  keyContributions: string[];
  technologies: string[];
}

export interface EducationResumeItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface AchievementResumeItem {
  title: string;
  organization: string;
  year: string;
  badge: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  summary: string;
  cvConfig: {
    hasUploadedPdf: boolean;
    pdfPath: string;
    fileName: string;
    atsPdfPath: string;
    atsFileName: string;
    pendingMessage: string;
  };
  education: EducationResumeItem[];
  skills: SkillCategory[];
  projects: ProjectResumeItem[];
  achievements: AchievementResumeItem[];
  startupExperience?: {
    role: string;
    company: string;
    period: string;
    description: string;
    outcomes: string[];
  };
}

export const RESUME_DATA: ResumeData = {
  name: 'Sneha Maurya',
  headline: 'MCA Postgraduate | Product Design · UI/UX · Software Development · Data Analysis · Testing',
  location: 'Nashik, Maharashtra, India',
  email: 'snehamaurya12200@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sneha-maurya-b842743b0/',
  githubUrl: 'https://github.com/snehamaurya12200-design',

  summary:
    'MCA postgraduate candidate with comprehensive skills across Product Design, UI/UX, Software Development, Data Analysis, and Software Testing. Combines human-centered design frameworks, modern web engineering (React, TypeScript, PHP, Tailwind CSS, Netlify), relational database management (SQL, DBMS), and multimodal AI systems (Google Gemini API, Context & Prompt Engineering) to build and deploy high-utility digital products. Proven track record in rapid high-stakes environments: 1st Runner-Up in the national NexaForge AI Challenge and Top 5 Finalist (Rank #28) in WebRush solo buildathon.',

  cvConfig: {
    hasUploadedPdf: true,
    pdfPath: '/Sneha_Maurya_Resume.pdf',
    fileName: 'Sneha_Maurya_Resume.pdf',
    atsPdfPath: '/Sneha_Maurya_Resume.pdf',
    atsFileName: 'Sneha_Maurya_Resume.pdf',
    pendingMessage:
      'Official resume PDF is ready for instant download and viewing!',
  },

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Sandip Institute of Engineering and Management (SIEM)',
      period: '2024 — Expected 2027',
      location: 'Nashik, Maharashtra, India',
      highlights: [
        'Advanced computer application systems, software architecture & data structures (DSA).',
        'Relational Database Management Systems (DBMS), SQL, and query optimization.',
        'Human-Computer Interaction (HCI) methodologies and interaction heuristics.',
        'Active postgraduate candidate currently in progress.',
      ],
    },
    {
      degree: 'Bachelor of Business Administration in Computer Applications (BBA-CA)',
      institution: 'Undergraduate Computer Applications & Business Systems',
      period: 'Graduated Foundations',
      location: 'Maharashtra, India',
      highlights: [
        'Relational database design (SQL), systems analysis, and software testing foundations.',
        'Developed foundational mental models for commercial product viability and data analytics.',
      ],
    },
  ],

  skills: [
    {
      title: 'Web Development & Frontend',
      subtitle: 'Dynamic & Interactive Web Engineering',
      skills: [
        'JavaScript (ES6+)',
        'HTML5 & Semantic Markup',
        'CSS3 & Modern Layouts',
        'PHP (Dynamic Web Apps)',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Netlify Deployment',
        'Vercel Edge',
      ],
    },
    {
      title: 'Database Management (DBMS)',
      subtitle: 'Relational Database Architecture & Querying',
      skills: [
        'SQL (Structured Query Language)',
        'DBMS Architecture',
        'Relational Schema Design',
        'Data Normalization',
        'Query Optimization',
        'Data Integrity & Constraints',
      ],
    },
    {
      title: 'Specialized & Modern Languages',
      subtitle: 'Algorithms & Analytical Computation',
      skills: [
        'C#',
        'R (for Data Analytics)',
        'Python',
        'C',
        'C++',
        'Java (Core)',
        'Data Structures & Algorithms (DSA)',
        'Git & GitHub Version Control',
      ],
    },
    {
      title: 'AI & Context Engineering',
      subtitle: 'Intelligent Systems & Multimodal Workflows',
      skills: [
        'Context Engineering',
        'Prompt Engineering',
        'Google Gemini API',
        'Google AI Studio',
        'Multimodal Vision & Voice UX',
        'AI-Assisted Prototyping',
      ],
    },
    {
      title: 'Product, UI/UX & Quality Disciplines',
      subtitle: 'User Experience & Software Engineering',
      skills: [
        'Software Development',
        'Data Analysis',
        'Software Testing & QA',
        'UI/UX Design',
        'Product Design',
        'Figma Design Systems',
        'WCAG AAA Accessibility',
        'User Research & Usability Testing',
      ],
    },
  ],

  projects: [
    {
      id: 'udyog-mitra',
      title: 'Udyog Mitra',
      roleOrContext: 'Vernacular AI Copilot for Small Businesses (Flagship Live Application)',
      statusBadge: 'MAIN PROJECT · LIVE DEPLOYED',
      liveUrl: 'https://udyog-mitra-qotd.vercel.app/',
      description:
        'Vernacular AI business copilot application designed to empower local Indian shopkeepers and SMEs to record ledgers, query business metrics, and parse handwritten bills through natural conversational workflows.',
      keyContributions: [
        'Designed bilingual Hindi/English voice dialog heuristics and streamlined speech confirmation flows.',
        'Structured Gemini multimodal prompt extraction pipelines to parse handwritten supplier paper bills.',
        'Engineered responsive mobile web interface deployed live on Vercel at udyog-mitra-qotd.vercel.app.',
      ],
      technologies: ['React', 'Gemini Multimodal API', 'Context Engineering', 'Voice Heuristics', 'Vercel'],
    },
    {
      id: 'accessgap',
      title: 'AccessGap',
      roleOrContext: 'Civic Built-Environment Accessibility Auditing Platform (Flagship)',
      statusBadge: 'MAIN PROJECT · LIVE DEPLOYED',
      liveUrl: 'https://accsses-gap-12.vercel.app/',
      description:
        'Built-environment accessibility platform deployed live at accsses-gap-12.vercel.app for cataloging physical accessibility barriers, running slope deviation audits, and managing 6-stage remediation lifecycles with WCAG AAA compliance.',
      keyContributions: [
        'Operationalized 6-stage physical barrier audit lifecycle: Audit → Score → Prioritize → Fix → Re-audit → Prove improvement.',
        'Engineered priority scoring algorithm weighting barrier severity by pedestrian foot traffic and physical slope deviations.',
        'Built high-contrast WCAG AAA accessibility dashboard deployed live on Vercel.',
      ],
      technologies: ['React', 'Accessibility Auditing', 'Design Tokens', 'WCAG AAA', 'Vercel'],
    },
    {
      id: 'your-life-in-rec',
      title: 'Your Life, In Receipts',
      roleOrContext: 'WebRush 6-Hour Timed Solo Buildathon',
      statusBadge: 'SUB PROJECT · TOP 5 FINALIST',
      liveUrl: 'https://yourlifeinrec.vercel.app/',
      description:
        'Experimental frontend application built and deployed solo within a strict 6-hour time limit. Converts abstract Spotify listening habits into a tactile 90s-style thermal cash-register receipt.',
      keyContributions: [
        'Engineered responsive receipt zig-zag tear polygon shaders and print animations.',
        'Built dynamic Spotify listening metric parsing logic into itemized cash register receipts.',
        'Shipped full production deployment to Vercel under live countdown pressure.',
      ],
      technologies: ['React', 'TypeScript', 'CSS Polygon Math', 'Vercel Edge'],
    },
    {
      id: 'the-first-week',
      title: 'The First Week',
      roleOrContext: 'Student Onboarding & Empathy Architecture',
      statusBadge: 'SUB PROJECT · CREATIVE CRAFT AWARD',
      liveUrl: 'https://first-week-of-clg.vercel.app/',
      description:
        'An empathetic college orientation web experience that replaces sterile administrative checklists with conversational peer matchmaking and anxiety-reducing roadmap milestones.',
      keyContributions: [
        'Conducted student journey mapping around anxiety triggers in the first 14 days of campus life.',
        'Designed conversational schedule pairing cards with compatibility tags.',
        'Built clickable high-fidelity interactive web prototype.',
      ],
      technologies: ['User Research', 'Information Architecture', 'Figma Wireframing', 'React'],
    },
    {
      id: 'mood-money',
      title: 'Mood Money',
      roleOrContext: 'Behavioral Finance Mobile Concept',
      statusBadge: 'SUB PROJECT · BEHAVIORAL UX',
      liveUrl: 'https://mood-money-hackathon-12.vercel.app/',
      description:
        'Gen Z personal-finance concept designed to counter guilt-inducing spreadsheets with emotional spend-tagging ("deserved a treat", "stress buy", "bored scrolling") and impulse pause loops.',
      keyContributions: [
        'Designed 15-minute checkout pause friction loops to mitigate impulse spending.',
        'Crafted friendly gamified financial health indicators with playful visual feedback.',
        'Published mobile design system with tokenized typography and color palettes.',
      ],
      technologies: ['Behavioral UX', 'Mobile Design', 'Gamification Heuristics'],
    },
  ],

  achievements: [
    {
      title: '1st Runner-Up — NexaForge × Unstop AI Challenge',
      organization: 'NexaForge × Unstop Creative Prompt Challenge 2026',
      year: '2026',
      badge: '1ST RUNNER-UP',
      description:
        'Awarded 1st Runner-Up in the national AI Prompt & Image Generation Challenge organized by NexaForge in partnership with Unstop, recognized for multimodal prompt precision and creative vision.',
    },
    {
      title: 'Top 10 Finalist (6th Place, Score: 96.0/100) — Prompt Run 2026',
      organization: 'Frontend Arena × Unstop',
      year: '2026',
      badge: 'TOP 10 FINALIST (96/100)',
      description:
        'Recognized for engineering excellence and design craftsmanship, placing 6th overall with a 96.0/100 score in competitive frontend hackathon.',
    },
    {
      title: 'Rank #28 — WebRush 2026 6-Hour Frontend Hackathon',
      organization: 'Frontend Arena × Unstop',
      year: '2026',
      badge: 'RANK #28',
      description:
        'Secured Rank #28 in 6-hour frontend hackathon for solo rapid build and live deployment of "Your Life, In Receipts".',
    },
    {
      title: 'National Space Tech Participant — Bharatiya Antariksh Hackathon',
      organization: 'ISRO (Indian Space Research Organisation)',
      year: '2024',
      badge: 'NATIONAL PARTICIPATION',
      description:
        'Participated in national-level space innovation hackathon addressing geospatial visualization and space application problem statements.',
    },
  ],

  startupExperience: {
    role: 'Product Designer (Startup Team Experience)',
    company: 'StuMate',
    period: '2024 — 2025',
    description:
      'Contributed end-to-end UI/UX design to an early-stage student collaboration and academic peer-matching platform.',
    outcomes: [
      'Conducted user research interviews with 28 university students to uncover academic collaboration roadblocks.',
      'Designed responsive student discovery feed, study room scheduling, and peer chat loops in Figma.',
      'Authored the StuMate design system component library, accelerating frontend handoff for the engineering team.',
      'Shipped the MVP that onboarded over 500 active beta students across campus pilot groups.',
    ],
  },
};
