export type PortfolioCategory = "Web Apps" | "Mobile Apps" | "Cloud" | "AI" | "UI/UX";

export type PortfolioProject = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  categories: PortfolioCategory[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "fintrack-web-app",
    title: "FinTrack Web Redesign",
    client: "FinTrack Inc.",
    industry: "Finance",
    categories: ["Web Apps", "UI/UX"],
    summary: "Rebuilt a legacy finance dashboard into a fast, data-dense web app.",
    challenge:
      "FinTrack's original dashboard took over 6 seconds to load account summaries and lost users during onboarding.",
    solution:
      "We rearchitected the frontend on Next.js with server components, redesigned the onboarding flow, and introduced a component library for consistent data visualization.",
    results: ["Load time cut from 6s to 1.2s", "38% increase in onboarding completion", "99.9% uptime post-launch"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
  },
  {
    slug: "raycrm-mobile-app",
    title: "RayCRM Mobile Companion",
    client: "RayCRM",
    industry: "Sales & SaaS",
    categories: ["Mobile Apps"],
    summary: "A field-ready mobile app so sales reps can update deals without a laptop.",
    challenge: "Reps lost deal context between client visits and desk time, leading to stale pipeline data.",
    solution:
      "We built a React Native companion app with offline-first sync, voice-to-text notes, and one-tap deal stage updates.",
    results: ["92% weekly active usage among reps", "Deal update latency down from days to minutes"],
    technologies: ["React Native", "Expo", "GraphQL", "SQLite"],
  },
  {
    slug: "cloud-migration-retailer",
    title: "Cloud Migration for a Regional Retailer",
    client: "Confidential Retail Group",
    industry: "Retail",
    categories: ["Cloud"],
    summary: "Migrated a monolithic on-premise inventory system to a scalable cloud architecture.",
    challenge: "Peak-season traffic regularly overwhelmed on-premise servers, causing checkout downtime.",
    solution:
      "We moved the platform to a containerized architecture on AWS with auto-scaling, and set up infrastructure-as-code for repeatable environments.",
    results: ["Zero downtime through the following peak season", "43% reduction in infrastructure cost"],
    technologies: ["AWS", "Kubernetes", "Terraform", "Node.js"],
  },
  {
    slug: "edulearn-recommendation-engine",
    title: "EduLearn Course Recommendation Engine",
    client: "EduLearn",
    industry: "Education",
    categories: ["AI"],
    summary: "An AI-driven recommendation system that lifted course completion rates.",
    challenge: "Learners struggled to find their next course, leading to drop-off after the first module.",
    solution:
      "We built a recommendation engine using learner progress and content similarity, surfaced directly in the learner dashboard.",
    results: ["27% increase in course completion", "19% increase in repeat enrollments"],
    technologies: ["Python", "PyTorch", "PostgreSQL", "Next.js"],
  },
  {
    slug: "healthplus-design-system",
    title: "HealthPlus Design System",
    client: "HealthPlus",
    industry: "Healthcare",
    categories: ["UI/UX"],
    summary: "A shared design system that unified three separate clinic-facing tools.",
    challenge: "Three internal tools had diverged visually and functionally, slowing down front-desk training.",
    solution:
      "We audited all three tools, consolidated components into a single accessible design system, and rebuilt shared flows like scheduling.",
    results: ["Onboarding time for new staff cut in half", "WCAG 2.1 AA compliance across all tools"],
    technologies: ["Figma", "Storybook", "React", "Radix UI"],
  },
  {
    slug: "taskpro-realtime-collab",
    title: "TaskPro Real-Time Collaboration",
    client: "TaskPro",
    industry: "Productivity SaaS",
    categories: ["Web Apps"],
    summary: "Added live multi-user editing to a project management tool.",
    challenge: "Teams working on shared boards overwrote each other's changes, causing lost updates.",
    solution:
      "We implemented real-time sync with conflict resolution using WebSockets, with presence indicators so teams can see who's editing what.",
    results: ["Zero reported overwrite conflicts since launch", "Session length up 22%"],
    technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
  },
];

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export const portfolioCategories: PortfolioCategory[] = ["Web Apps", "Mobile Apps", "Cloud", "AI", "UI/UX"];
