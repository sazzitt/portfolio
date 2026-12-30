export interface CaseStudyShowcase {
  heroImage: string;
  landingVideo: string;
  reelVideo: string;
  workspaceVideo: string;
  subSections: {
    label: string;
    caption: string;
    image: string;
  }[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  role: string;
  stackLabel: string;
  year: string;
  location: string;
  stack: string[];
  filterTags: ("ai" | "dev")[];
  description: string;
  challenge: string;
  solution: string;
  highlights: { title: string; detail: string; image: string }[];
  showcase?: CaseStudyShowcase;
  liveUrl: string;
  githubUrl: string;
  image: string;
  modalBg: string;
  bandBg: string;
  cardBg: string;
  accent: string;
}

export const DEPLOYED_PROJECTS: Project[] = [
  {
    id: "briefready",
    slug: "briefready",
    title: "BriefReady",
    category: "AI Systems & Product",
    role: "AI Engineering & Architecture",
    stackLabel: "Python, LLMs, Prompt Pipelines",
    year: "2026",
    location: "India",
    stack: ["Python", "LLMs", "Requirement AI", "Vercel"],
    filterTags: ["ai", "dev"],
    description:
      "AI-powered platform that transforms unstructured client requests into structured project briefs with requirement classification, deliverables checklists, and clarification questions.",
    challenge:
      "Clients often share messy, incomplete project ideas across chats and voice notes—leading to scope creep, missed requirements, and endless back-and-forth.",
    solution:
      "Built an LLM-driven requirement intelligence pipeline that parses raw input, classifies functional vs. non-functional specs, generates actionable deliverables checklists, and surfaces smart clarification questions automatically.",
    highlights: [
      {
        title: "Requirement Classifier",
        detail: "Automatically splits messy client prompts into prioritized scope items and technical milestones.",
        image: "/projects/briefready-1.png",
      },
      {
        title: "Deliverables Checklist",
        detail: "Generates structured milestone checklists ready for engineering handoff and estimation.",
        image: "/projects/briefready-2.png",
      },
      {
        title: "Clarification Engine",
        detail: "Detects missing constraints and drafts targeted follow-up questions before kickoff.",
        image: "/projects/briefready-3.png",
      },
    ],
    liveUrl: "https://brief-ready-blush.vercel.app",
    githubUrl: "https://github.com/sazzitt/BriefReady",
    image: "/projects/briefready.png",
    showcase: {
      heroImage: "/projects/briefready/editorial-desk.jpg",
      landingVideo: "/projects/briefready/landing-walkthrough.mp4",
      reelVideo: "/projects/briefready/briefready-reel.mp4",
      workspaceVideo: "/projects/briefready/workspace-walkthrough.mp4",
      subSections: [
        {
          label: "ANALYZE",
          caption: "PDF & prompt parsing",
          image: "/projects/briefready/analyze-papers.jpg",
        },
        {
          label: "STRUCTURE",
          caption: "Cited project briefs",
          image: "/projects/briefready/editorial-desk.jpg",
        },
        {
          label: "ALIGN",
          caption: "Clarification sign-off",
          image: "/projects/briefready/align-table.jpg",
        },
        {
          label: "SECURITY",
          caption: "Isolated RLS workspace",
          image: "/projects/briefready/security-arch.jpg",
        },
      ],
    },
    modalBg: "#E3E6EC",
    bandBg: "#E6EAF2",
    cardBg: "#141824",
    accent: "#455CE9",
  },
  {
    id: "skillmate",
    slug: "skillmate",
    title: "SkillMate",
    category: "Design & Development",
    role: "Full-Stack Product Engineering",
    stackLabel: "TypeScript, Next.js, Tailwind",
    year: "2026",
    location: "India",
    stack: ["TypeScript", "Next.js", "Peer Exchange", "Vercel"],
    filterTags: ["dev"],
    description:
      "A cross-college student platform to discover nearby peers, exchange skills, offer services, and collaborate on real projects.",
    challenge:
      "Talented students across nearby campuses rarely have a focused way to find collaborators, swap skills, or offer peer services outside scattered group chats.",
    solution:
      "Engineered a clean TypeScript and Next.js discovery platform with skill-based peer matching, service listings, and frictionless cross-campus collaboration.",
    highlights: [
      {
        title: "Nearby Peer Discovery",
        detail: "Filter and connect with verified students across colleges by skill, availability, and interest.",
        image: "/projects/skillmate-1.png",
      },
      {
        title: "Skill Exchange Loops",
        detail: "Barter design, coding, or editing skills directly with structured collaboration requests.",
        image: "/projects/skillmate-2.png",
      },
      {
        title: "Campus Service Hub",
        detail: "Showcase micro-services and portfolio work in a fast, mobile-first interface.",
        image: "/projects/skillmate-3.png",
      },
    ],
    liveUrl: "https://skill-mate-seven.vercel.app",
    githubUrl: "https://github.com/sazzitt/SkillMate",
    image: "/projects/skillmate.png",
    showcase: {
      heroImage: "/projects/skillmate/mumbai-dusk-poster.jpg",
      landingVideo: "/projects/skillmate/landing-walkthrough.mp4",
      reelVideo: "/projects/skillmate/mumbai-dusk-reel.mp4",
      workspaceVideo: "/projects/skillmate/sections-walkthrough.mp4",
      subSections: [
        {
          label: "ABOUT",
          caption: "Cross-campus collaboration",
          image: "/projects/skillmate/students-cafe-wide.jpg",
        },
        {
          label: "MODES",
          caption: "Paid tasks, swaps & study",
          image: "/projects/skillmate/pair-coding.jpg",
        },
        {
          label: "MUMBAI",
          caption: "20 MMR localities · privacy-first",
          image: "/projects/skillmate/mumbai-twilight.jpg",
        },
        {
          label: "DISCOVER",
          caption: "AI-powered peer matching",
          image: "/projects/skillmate/campus-library-1.jpg",
        },
      ],
    },
    modalBg: "#E0D9D1",
    bandBg: "#EAE7E1",
    cardBg: "#1C1D20",
    accent: "#6366F1",
  },
  {
    id: "paisaplot",
    slug: "paisaplot",
    title: "PaisaPlot",
    category: "Interactive FinTech",
    role: "Simulation & Frontend Engineering",
    stackLabel: "TypeScript, Financial Modeling",
    year: "2026",
    location: "India",
    stack: ["TypeScript", "Forecasting", "Risk Engine", "Vercel"],
    filterTags: ["ai", "dev"],
    description:
      "An interactive personal finance simulator that helps users manage a ₹10,000 budget over 30 days, simulate spending decisions, track savings goals, forecast balances, and understand financial risk.",
    challenge:
      "Static expense trackers only show what you already spent—they don't let students or young earners test how today's decisions impact the next 30 days.",
    solution:
      "Designed a 30-day interactive cashflow simulator around a ₹10,000 budget with real-time balance forecasting, savings goal tracking, and risk indicators.",
    highlights: [
      {
        title: "30-Day Cashflow Sim",
        detail: "Test daily spending scenarios on a ₹10,000 budget and watch end-of-month projections update live.",
        image: "/projects/paisaplot-1.png",
      },
      {
        title: "Savings Goal Tracking",
        detail: "Visualize target milestones alongside discretionary spend trade-offs.",
        image: "/projects/paisaplot-2.png",
      },
      {
        title: "Risk Forecasting",
        detail: "Highlights potential shortfall days early so users can adjust habits before running low.",
        image: "/projects/paisaplot-3.png",
      },
    ],
    liveUrl: "https://paisa-plot.vercel.app",
    githubUrl: "https://github.com/sazzitt/PaisaPlot",
    image: "/projects/paisaplot.png",
    modalBg: "#DCE6E4",
    bandBg: "#E2ECEA",
    cardBg: "#0F2422",
    accent: "#14B8A6",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return DEPLOYED_PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = DEPLOYED_PROJECTS.findIndex((p) => p.slug === slug);
  return DEPLOYED_PROJECTS[(idx + 1) % DEPLOYED_PROJECTS.length];
}
