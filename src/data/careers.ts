export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    department: "Engineering",
    location: "Noida, India / Remote",
    type: "Full-time",
    experience: "2-4 years",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    description:
      "Build the interfaces our clients' users touch every day — performant, accessible, and easy for the next engineer to extend.",
    responsibilities: [
      "Build responsive, accessible interfaces from design specs",
      "Collaborate with designers to refine interaction details",
      "Write maintainable, well-tested component code",
      "Participate in code reviews and technical planning",
    ],
    requirements: [
      "2+ years building production React applications",
      "Strong command of TypeScript and modern CSS",
      "Experience with Next.js or a similar meta-framework",
      "An eye for detail in spacing, motion, and typography",
    ],
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    department: "Engineering",
    location: "Noida, India / Remote",
    type: "Full-time",
    experience: "2-5 years",
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    description:
      "Design and maintain the APIs and data layers that power our client platforms at scale.",
    responsibilities: [
      "Design REST and GraphQL APIs",
      "Model and optimize relational and document databases",
      "Own service reliability and performance",
      "Mentor junior engineers on backend practices",
    ],
    requirements: [
      "3+ years with Node.js in production",
      "Strong SQL and NoSQL database design skills",
      "Experience with cloud deployment (AWS or GCP)",
      "Comfort owning a service end to end",
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Noida, India / Remote",
    type: "Full-time",
    experience: "3-5 years",
    skills: ["React", "Node.js", "MongoDB", "AWS"],
    description:
      "Move fluidly across frontend and backend to ship full features for client projects, start to finish.",
    responsibilities: [
      "Build end-to-end features across the stack",
      "Work directly with clients on requirements",
      "Set up and maintain CI/CD pipelines",
      "Contribute to architecture decisions",
    ],
    requirements: [
      "3+ years of full-stack development experience",
      "Comfortable owning a feature from spec to deployment",
      "Experience with cloud infrastructure",
      "Clear written communication for client-facing work",
    ],
  },
  {
    slug: "react-native-developer",
    title: "React Native Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "2-4 years",
    skills: ["React Native", "Expo", "TypeScript", "Firebase"],
    description: "Build cross-platform mobile apps that feel native on both iOS and Android.",
    responsibilities: [
      "Build and maintain React Native applications",
      "Integrate native modules where needed",
      "Optimize app performance and startup time",
      "Manage App Store and Play Store release cycles",
    ],
    requirements: [
      "2+ years shipping React Native apps to production",
      "Experience with native build tooling (Xcode, Android Studio)",
      "Familiarity with offline-first patterns",
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    location: "Noida, India / Remote",
    type: "Full-time",
    experience: "2-4 years",
    skills: ["Figma", "Prototyping", "User Research", "Design Systems"],
    description: "Shape the experience layer for client products — from research through polished handoff.",
    responsibilities: [
      "Conduct user research and usability testing",
      "Design wireframes, prototypes, and high-fidelity UI",
      "Build and maintain design systems",
      "Partner closely with engineering on implementation",
    ],
    requirements: [
      "2+ years of product design experience",
      "A portfolio showing end-to-end design process",
      "Working knowledge of accessibility standards",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Remote",
    type: "Full-time",
    experience: "3-6 years",
    skills: ["AWS", "Kubernetes", "Terraform", "CI/CD"],
    description: "Keep client infrastructure reliable, secure, and cost-efficient as it scales.",
    responsibilities: [
      "Design and maintain cloud infrastructure",
      "Build and improve CI/CD pipelines",
      "Set up monitoring, alerting, and incident response",
      "Drive cost optimization initiatives",
    ],
    requirements: [
      "3+ years in a DevOps or SRE role",
      "Hands-on experience with Kubernetes and Terraform",
      "Strong understanding of cloud security practices",
    ],
  },
  {
    slug: "ai-ml-engineer",
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    experience: "2-5 years",
    skills: ["Python", "PyTorch", "LLMs", "MLOps"],
    description: "Turn client business problems into shipped, monitored machine learning features.",
    responsibilities: [
      "Design and fine-tune models for client use cases",
      "Build data pipelines for training and inference",
      "Deploy and monitor models in production",
      "Translate ambiguous problems into measurable ML tasks",
    ],
    requirements: [
      "2+ years building and deploying ML models",
      "Strong Python skills and familiarity with PyTorch",
      "Experience with LLM-based products is a plus",
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobs.find((job) => job.slug === slug);
}
