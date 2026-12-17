export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  features: string[];
};

export const products: Product[] = [
  {
    slug: "fintrack",
    name: "FinTrack",
    category: "Finance",
    shortDescription: "Personal finance tracker. Track, plan, grow.",
    description:
      "FinTrack helps individuals and small teams track spending, set budgets, and understand where money actually goes — with bank-grade security and no spreadsheets required.",
    technologies: ["React Native", "Node.js", "PostgreSQL", "Plaid API"],
    features: [
      "Automatic transaction categorization",
      "Budget goals with real-time alerts",
      "Multi-account net worth tracking",
      "Shared budgets for households",
    ],
  },
  {
    slug: "raycrm",
    name: "RayCRM",
    category: "Sales",
    shortDescription: "Customer relationship management. Engage, manage, grow.",
    description:
      "RayCRM keeps sales and support teams aligned around one customer record, with pipeline views built for teams who close deals over weeks, not clicks.",
    technologies: ["Next.js", "Express", "MongoDB", "Redis"],
    features: [
      "Visual pipeline and deal stages",
      "Email and calendar sync",
      "Automated follow-up sequences",
      "Custom reporting dashboards",
    ],
  },
  {
    slug: "taskpro",
    name: "TaskPro",
    category: "Productivity",
    shortDescription: "Project management tool. Plan, track, achieve.",
    description:
      "TaskPro gives cross-functional teams one place to plan sprints, assign work, and see what's actually blocking delivery — without the setup overhead of heavier tools.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    features: [
      "Kanban and timeline views",
      "Real-time collaboration",
      "Workload balancing across teams",
      "Time tracking and reporting",
    ],
  },
  {
    slug: "edulearn",
    name: "EduLearn",
    category: "Education",
    shortDescription: "Online learning platform. Learn, grow, achieve.",
    description:
      "EduLearn powers cohort-based and self-paced courses for training organizations, with progress tracking that gives instructors a clear read on where learners get stuck.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS S3"],
    features: [
      "Cohort and self-paced course modes",
      "Video streaming with adaptive bitrate",
      "Quizzes and certification tracking",
      "Instructor analytics dashboard",
    ],
  },
  {
    slug: "healthplus",
    name: "HealthPlus",
    category: "Healthcare",
    shortDescription: "Patient management platform for clinics.",
    description:
      "HealthPlus streamlines appointment scheduling, patient records, and billing for small and mid-size clinics, built around real front-desk workflows.",
    technologies: ["React", "Express", "MongoDB", "Twilio"],
    features: [
      "Appointment scheduling with reminders",
      "Secure patient record management",
      "Insurance and billing workflows",
      "Telehealth video consultations",
    ],
  },
  {
    slug: "ecommerce-platform",
    name: "E-Commerce Platform",
    category: "Retail",
    shortDescription: "Headless commerce for growing online stores.",
    description:
      "A headless commerce platform for brands that have outgrown template storefronts but aren't ready for a full custom rebuild — flexible storefronts, one inventory system.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    features: [
      "Headless storefront with custom frontend",
      "Multi-currency and multi-warehouse support",
      "Abandoned cart recovery",
      "Built-in analytics and A/B testing",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
