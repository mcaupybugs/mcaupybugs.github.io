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
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "X", href: site.links.x },
  { label: "Instagram", href: site.links.instagram },
  { label: "McaupyBugs on YouTube", href: site.links.youtube },
  { label: "McaupyGrinds on YouTube", href: site.links.youtubeGrinds },
  { label: "Email", href: site.links.email },
  { label: "Buy me a coffee", href: site.links.coffee },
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

export type Kind = "AI" | "Desktop" | "Game" | "Web";

export type Project = {
  name: string;
  year: string;
  kind: Kind;
  description: string;
  tags: string[];
  /** The project's own colours. The page wears them while the project is picked. */
  world: { bg: string; ink: string };
  /** A small working version, from components/toys. Without one, the name fills the tile. */
  toy?: "tazyy" | "thatclip" | "wherezit" | "voice" | "lamp" | "life" | "perch" | "trudy";
  /** What to do with the toy, in a few words. */
  hint?: string;
  live?: string;
  code?: string;
  /** Shown on the first screen. Keep it to eight. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "tazyy",
    year: "2026",
    kind: "Desktop",
    description:
      "Offline voice typing for Mac, Windows and Linux. It drops the ums and follows the corrections you say out loud.",
    tags: ["Rust", "Tauri", "Local AI"],
    world: { bg: "#06525c", ink: "#ffffff" },
    toy: "tazyy",
    hint: "Hold the key. It plays a sample, so your microphone stays off.",
    live: "https://mcaupybugs.github.io/tazyy/",
    code: "https://github.com/mcaupybugs/tazyy",
    featured: true,
  },
  {
    name: "ThatClip",
    year: "2026",
    kind: "Desktop",
    description:
      "Describe a moment and it opens the right video at the right second. The search runs on your own computer.",
    tags: ["Rust", "Tauri", "Local AI"],
    world: { bg: "#191919", ink: "#ffffff" },
    toy: "thatclip",
    hint: "Pick a search. These are my own clips.",
    live: "https://mcaupybugs.github.io/ThatClip/",
    code: "https://github.com/mcaupybugs/ThatClip",
    featured: true,
  },
  {
    name: "Wherezit",
    year: "2026",
    kind: "Desktop",
    description:
      "Ask out loud how to do something in any Mac app, and an arrow lands on the button. It runs on your own Mac.",
    tags: ["Rust", "macOS", "Local AI"],
    world: { bg: "#e4e9f0", ink: "#17181a" },
    toy: "wherezit",
    hint: "Click where the arrow points.",
    live: "https://mcaupybugs.github.io/wherezit/",
    code: "https://github.com/mcaupybugs/wherezit",
    featured: true,
  },
  {
    name: "Voice agent",
    year: "2026",
    kind: "AI",
    description:
      "Answers questions about my work on a call, built on LiveKit. The live trial runs in your browser with prepared answers.",
    tags: ["Voice", "LiveKit", "Python"],
    world: { bg: "#ff4f1f", ink: "#14171b" },
    toy: "voice",
    hint: "Move around it, or press it.",
    live: "https://mcaupybugs.github.io/voice-agent/",
    featured: true,
  },
  {
    name: "Night Run",
    year: "2026",
    kind: "Game",
    description: "An endless night-skiing game where all you can see is your headlamp. Built in Godot 4.",
    tags: ["Godot", "Android"],
    world: { bg: "#080b1a", ink: "#ffd98a" },
    toy: "lamp",
    hint: "Move the headlamp.",
    live: "https://mcaupybugs.github.io/nightrun/",
    featured: true,
  },
  {
    name: "Loop Engineering",
    year: "2026",
    kind: "AI",
    description:
      "An AI loop that builds Conway's Game of Life. The test results decide when it is finished, never the model's opinion.",
    tags: ["Agents", "Python"],
    world: { bg: "#f6d92f", ink: "#1b1800" },
    toy: "life",
    hint: "Draw some cells.",
    code: "https://github.com/mcaupybugs/loopengineering",
    featured: true,
  },
  {
    name: "Perch",
    year: "2026",
    kind: "Desktop",
    description: "A pinboard for AI answers that lives in your Mac's notch, so a good table never scrolls away.",
    tags: ["macOS", "Windows", "TypeScript"],
    world: { bg: "#000000", ink: "#ffffff" },
    toy: "perch",
    hint: "Open the notch, then sort the rows.",
    live: "https://mcaupybugs.github.io/perch-waitlist/",
    code: "https://github.com/mcaupybugs/perch",
    featured: true,
  },
  {
    name: "Trudy",
    year: "2026",
    kind: "AI",
    description:
      "A local-first memory layer for AI assistants. It pulls lasting facts from your chats and serves them to tools over MCP.",
    tags: ["MCP", "TypeScript"],
    world: { bg: "#99f6e4", ink: "#0b3b45" },
    toy: "trudy",
    hint: "Pick what it remembers and watch the answer change.",
    code: "https://github.com/mcaupybugs/Trudy",
    featured: true,
  },
  {
    name: "EduAgent",
    year: "2026",
    kind: "AI",
    description: "Generates full courses with chapters, sections and companion code projects from a single topic.",
    tags: ["LLM", "Python"],
    world: { bg: "#2b3fe0", ink: "#ffffff" },
    code: "https://github.com/mcaupybugs/EduAgent",
  },
  {
    name: "Inference Server",
    year: "2026",
    kind: "AI",
    description: "An LLM server written from scratch, streaming over REST and gRPC, to learn how serving works.",
    tags: ["Python", "gRPC"],
    world: { bg: "#d9cdf7", ink: "#24124d" },
    code: "https://github.com/mcaupybugs/InferenceServer",
  },
  {
    name: "Job search skill",
    year: "2026",
    kind: "AI",
    description: "A Claude skill that searches job boards, scores fit, and tailors a resume and cover letter for each role.",
    tags: ["Claude", "Skills"],
    world: { bg: "#0d5f3a", ink: "#e9fff3" },
    code: "https://github.com/mcaupybugs/claude-job-apply-skill-moli",
  },
  {
    name: "Code review agent",
    year: "2025",
    kind: "AI",
    description:
      "A LangGraph reviewer with security, performance and testing agents plus a reflection pass. Runs on AKS.",
    tags: ["LangGraph", "RAG", "Kubernetes"],
    world: { bg: "#ffd3df", ink: "#5a0a26" },
  },
  {
    name: "Minimal n8n",
    year: "2025",
    kind: "Web",
    description: "A small workflow builder in the style of n8n: drag nodes, connect them and watch the run.",
    tags: ["Next.js", "React Flow"],
    world: { bg: "#c9ea6e", ink: "#1d2a00" },
    code: "https://github.com/mcaupybugs/minimal-n8n",
  },
  {
    name: "AI Fiesta clone",
    year: "2025",
    kind: "Web",
    description: "One chat window for ChatGPT, Claude, Gemini, Perplexity and DeepSeek.",
    tags: ["React", "TypeScript"],
    world: { bg: "#5b1a78", ink: "#ffe9ff" },
    code: "https://github.com/mcaupybugs/AIFiestaCloneYT",
  },
];

/** McaupyGrinds videos on the home page. The first one starts in the big player. Thumbnails: public/videos/<id>.jpg */
export const videos = [
  { id: "NGYnhJzbBfc", title: "I Built Cursor From Scratch" },
  { id: "rGuckUlfHGo", title: "I Built My Own GPT From Scratch (It Writes Hindi)" },
  { id: "4eDGUVm3bvI", title: "GPT-4 vs My Own Tokenizer: Why AI Charges Hindi Extra" },
  { id: "YCeCDCFdFkQ", title: "I Built Conway's Game of Life Using Loop Engineering" },
  { id: "_enVU9pvzoc", title: "Design a Scalable Notification System" },
  { id: "_gvnWc0etoc", title: "How I Would Design Google Maps in a System Design Interview" },
  { id: "1vP59PnOwIY", title: "How to Design a Monitoring & Alerting System" },
  { id: "BoOc7xULN-4", title: "This Tool Gives Your AI Coding Assistant Memory" },
];
