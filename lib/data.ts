export const site = {
  name: "Vishal Yadav",
  handle: "mcaupybugs",
  url: "https://mcaupybugs.github.io",
  location: "Bengaluru, India",
  links: {
    github: "https://github.com/mcaupybugs",
    linkedin: "https://www.linkedin.com/in/mcaupybugs", // TODO: confirm slug (LinkedIn blocks automated checks)
    x: "https://x.com/mcaupybugs",
    instagram: "https://www.instagram.com/mcaupybugs/",
    youtube: "https://www.youtube.com/@mcaupybugs",
    youtubeGrinds: "https://www.youtube.com/@mcaupygrinds",
    coffee: "https://buymeacoffee.com/mcaupybugs",
    email: "mailto:mcaupybugs@gmail.com",
  },
};

export const socials = [
  { label: "github", href: site.links.github },
  { label: "linkedin", href: site.links.linkedin },
  { label: "x", href: site.links.x },
  { label: "instagram", href: site.links.instagram },
  { label: "youtube", href: site.links.youtube },
  { label: "youtube (grinds)", href: site.links.youtubeGrinds },
  { label: "email", href: site.links.email },
  { label: "buy me a coffee", href: site.links.coffee },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: "Microsoft",
    role: "Software Engineer II",
    period: "2022 – 2026",
    points: [
      "Cut a hot path from 1,200 ms to 25 ms by adding local caching in front of SQL stored procedures.",
      "Designed a multi-tenant architecture for onboarding third-party SaaS partners, saving $2M in infrastructure.",
      "Built SMB file-share support for containers in Azure Container Apps, adopted across 200k applications.",
      "Tuned Kubernetes (network policies, KEDA autoscaling) to host partner offerings, saving $300K a year.",
      "Shipped partner-facing product surfaces used by Confluent, Elastic and MongoDB, with 20k daily users.",
    ],
  },
  {
    company: "Upwork",
    role: "Freelance developer",
    period: "2025",
    points: [
      "Built one-off and recurring payments with Stripe and PayPal subscriptions for EcoAiCycle.",
    ],
  },
  {
    company: "Microsoft",
    role: "Software Engineer Intern",
    period: "2021",
    points: [
      "Built a queue–worker telemetry pipeline for a 10K+ RPS service and a Power BI monitoring dashboard.",
    ],
  },
];

export type Project = {
  name: string;
  year: string;
  description: string;
  tags: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Voice agent",
    year: "2026",
    description:
      "A voice agent that answers questions about my work, built on LiveKit. The live trial runs in your browser with prepared answers.",
    tags: ["Voice", "LiveKit", "Python"],
    href: "https://mcaupybugs.github.io/voice-agent/",
    featured: true,
  },
  {
    name: "Trudy",
    year: "2026",
    description:
      "A local-first memory layer for AI assistants. Extracts durable facts from your chats and serves them to tools over MCP.",
    tags: ["MCP", "TypeScript", "Agents"],
    href: "https://github.com/mcaupybugs/Trudy",
    featured: true,
  },
  {
    name: "Perch",
    year: "2026",
    description: "A pinboard for AI responses that lives in your Mac's notch.",
    tags: ["macOS", "TypeScript"],
    href: "https://mcaupybugs.github.io/perch-waitlist/",
    featured: true,
  },
  {
    name: "Loop Engineering",
    year: "2026",
    description:
      "A watchable demo of an AI loop that builds Conway's Game of Life, gated by real test results instead of the model's opinion.",
    tags: ["Agents", "Python"],
    href: "https://github.com/mcaupybugs/loopengineering",
    featured: true,
  },
  {
    name: "Night Run",
    year: "2026",
    description: "An endless night-skiing game where all you can see is your headlamp. Built in Godot 4.",
    tags: ["Game", "Godot"],
    href: "https://mcaupybugs.github.io/nightrun/",
    featured: true,
  },
  {
    name: "EduAgent",
    year: "2026",
    description:
      "Generates full courses with chapters, sections and companion code projects from a single topic.",
    tags: ["LLM", "Python"],
    href: "https://github.com/mcaupybugs/EduAgent",
  },
  {
    name: "LLM Inference Server",
    year: "2026",
    description: "A from-scratch inference server with streaming over REST and gRPC, written to learn how serving works.",
    tags: ["Python", "gRPC"],
    href: "https://github.com/mcaupybugs/InferenceServer",
  },
  {
    name: "Job search Claude skill",
    year: "2026",
    description:
      "A Claude skill that searches job boards, scores fit, and tailors a resume and cover letter for each role.",
    tags: ["Claude", "Skills"],
    href: "https://github.com/mcaupybugs/claude-job-apply-skill-moli",
  },
  {
    name: "AI code review agent",
    year: "2025",
    description:
      "Multi-agent LangGraph reviewer with security, performance and testing agents plus a reflection pass. Runs on AKS.",
    tags: ["LangGraph", "RAG", "Kubernetes"],
  },
];
