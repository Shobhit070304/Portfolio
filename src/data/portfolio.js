import relayxLogoRaw from "../assets/relayx_logo?raw";
import loopdeskLogoRaw from "../assets/loopdesk_logo?raw";
import buildscapeLogoRaw from "../assets/buildscape_logo?raw";
import storiiLogoRaw from "../assets/storii_logo?raw";
import linklyLogoRaw from "../assets/linkly_logo?raw";
import mrikalLogo from "../assets/mrikal.png";
import mediumLogo from "../assets/medium.png";

const svgToDataUri = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const assets = {
  mrikalLogo,
  mediumLogo,
};

export const profile = {
  name: "Shobhit Sharma",
  role: "Software Engineer",
  location: "New Delhi, India",
  email: "sharmashobhit1000@gmail.com",
  phone: "+91 7428116302",
  availability: "Open to Backend & AI Engineering roles",
  links: {
    github: "https://github.com/Shobhit070304",
    linkedin: "https://www.linkedin.com/in/shobhit-sharma-17bb4223a/",
    medium: "https://medium.com/@sharmashobhit1000",
    leetcode: "https://leetcode.com/u/sharmashobhit1000/",
    gfg: "https://auth.geeksforgeeks.org/user/Shobhit070304/",
    codingNinjas:
      "https://www.codingninjas.com/codestudio/profile/Shobhit070304",
    hackerrank: "https://www.hackerrank.com/sharmashobhit102",
  },
};

// Ordered core stack displayed directly on the Main tab
export const skillGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "Python", "JavaScript", "SQL", "C++"],
  },
  {
    label: "Backend & Data",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "PostgreSQL (pgvector)",
      "Redis",
      "BullMQ",
      "MongoDB",
    ],
  },
  {
    label: "Cloud & AI",
    items: [
      "RAG",
      "LangChain",
      "Groq & Gemini",
      "AWS (Lambda/EC2/S3)",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    label: "AI Tooling",
    items: ["Claude", "Codex", "Antigravity"],
  },
];

export const experiences = [
  {
    company: "Mrikal",
    logo: mrikalLogo,
    role: "Software Engineer Intern",
    duration: "5 months",
    location: "Gurugram, India",
    period: "Jan – Jun 2026",
    highlights: [
      {
        parts: [
          "Cut API response times by ",
          { text: "60%", highlight: true },
          " by optimizing slow SQL queries with targeted indexing, and deployed monitored services via ",
          {
            text: "AWS Lambda, API Gateway, Docker, and CloudWatch",
            highlight: true,
          },
          ".",
        ],
      },
      {
        parts: [
          "Reduced manual approval effort by ",
          { text: "70%", highlight: true },
          " by shipping RBAC, OTP verification, and bulk Excel import/export in the admin portal.",
        ],
      },
      {
        parts: [
          "Cut manual data entry by ",
          { text: "50%", highlight: true },
          " with an ",
          { text: "LLM-powered", highlight: true },
          " profile enrichment pipeline generating structured summaries.",
        ],
      },
      {
        parts: [
          "Re-architected the billing queue into an ",
          { text: "event-driven pipeline", highlight: true },
          " decoupling ",
          { text: "3+ microservices", highlight: true },
          " to maintain availability during downstream failures.",
        ],
      },
      {
        parts: [
          "Eliminated duplicate and stale production records across appointments, billing, and prescriptions, and delivered validated ",
          { text: "Node.js REST APIs", highlight: true },
          ", slot editing, referral rewards, Google Maps autocomplete, and patient feedback end to end.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: "relayx",
    title: "RelayX",
    logo: svgToDataUri(relayxLogoRaw),
    logoBg: "bg-transparent",
    subtitle: "Background Job Platform",
    year: "2026",
    featured: true,
    oneLiner:
      "Runs webhooks, emails, and scheduled jobs reliably in the background",
    description:
      "RelayX handles heavy, delayed, and recurring background tasks outside the main web flow—using Redis and BullMQ for fast job execution and PostgreSQL to keep a clean history of every run.",
    highlights: [
      "Runs live webhooks (with safety guards), scheduled cron jobs, and delayed tasks without slowing down the API.",
      "Enforces per-task rate limits in Redis without blocking workers, and cancels stalled jobs on timeout.",
      "Retries failed jobs automatically and moves stuck tasks to a dead-letter queue for one-click recovery.",
      "Streams live job updates to the dashboard over SSE, backed by automated tests, Docker, and CI.",
    ],
    techStack: [
      "Node.js",
      "TypeScript",
      "Express",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "Next.js",
      "SSE",
      "Docker",
    ],
    source: "https://github.com/Shobhit070304/distributed-job-platform",
    demo: "https://relayyx.vercel.app/",
  },
  {
    id: "loopdesk",
    title: "Loopdesk",
    logo: svgToDataUri(loopdeskLogoRaw),
    logoBg: "bg-transparent border border-border/80",
    subtitle: "AI Email Support Agent",
    year: "2026",
    featured: true,
    oneLiner:
      "Replies to support emails using company docs, with safety checks",
    description:
      "Loopdesk connects to team support inboxes, hides personal details before calling AI models, finds answers in uploaded policy docs, and double-checks replies before sending or routing them to human review.",
    highlights: [
      "Polls Resend inboxes automatically and sends threaded replies while keeping each workspace isolated.",
      "Masks sensitive details like emails, phone numbers, and card numbers locally before any AI call.",
      "Finds accurate answers using vector + keyword search and caches repeat questions to cut AI calls.",
      "Double-checks drafted replies against policy docs and sends uncertain ones to a human review inbox.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Groq",
      "Gemini",
      "Resend",
      "Next.js",
    ],
    source: "https://github.com/Shobhit070304/Loopdesk",
    demo: "https://loopdeskx.vercel.app/",
  },
  {
    id: "buildscape",
    title: "BuildScape",
    logo: svgToDataUri(buildscapeLogoRaw),
    logoBg: "bg-transparent border border-border/80",
    subtitle: "Developer Learning Platform",
    year: "2026",
    featured: true,
    oneLiner:
      "11 hands-on project guides with an AI tutor and coding streak tracker",
    description:
      "BuildScape helps developers learn by building real projects instead of watching tutorials—offering 11 step-by-step blueprints across Go, Next.js, FastAPI, Spring Boot, and Rust with an AI coding tutor and notes.",
    highlights: [
      "Includes 11 multi-phase project guides across backend, frontend, AI, and systems tracks.",
      "Loads guides on demand with Markdown notes, reflection checks, and architecture diagrams.",
      "Streams task-specific help from a Groq AI tutor with automatic fallback and 7-day chat memory.",
      "Supports Google & GitHub sign-in with session control, a 365-day activity heatmap, and reliable emails.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Upstash Redis",
      "Groq",
      "OAuth",
      "Playwright",
      "Docker",
    ],
    source: "https://github.com/Shobhit070304/BuildScape",
    demo: "https://buildscapee.vercel.app/",
  },
  {
    id: "storii",
    title: "Storii",
    logo: svgToDataUri(storiiLogoRaw),
    logoBg: "bg-transparent border border-border/60",
    subtitle: "Story & Q&A Platform",
    year: "2025",
    featured: false,
    oneLiner:
      "Share anonymous stories, ask questions, and keep a personal desk",
    description:
      "Storii is a clean community space for sharing lived experiences, asking questions, posting anonymously, and organizing stories in a personal desk.",
    highlights: [
      "Supports anonymous story publishing and Q&A threads with clean input validation.",
      "Built with Google sign-in and a personal desk backed by Neon PostgreSQL.",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Neon",
      "Google OAuth",
      "Zod",
    ],
    source: "https://github.com/Shobhit070304/storii",
    demo: "https://storii-ten.vercel.app/",
  },
  {
    id: "linkly",
    title: "Linkly",
    logo: svgToDataUri(linklyLogoRaw),
    logoBg: "bg-neutral-900/80 border border-border/80 p-1",
    subtitle: "Fast URL Shortener",
    year: "2025",
    featured: false,
    oneLiner:
      "Fast Redis-cached link shortener with background click tracking",
    description:
      "Linkly keeps link redirects under 20ms using Redis caching while tracking clicks in the background so redirects stay instant.",
    highlights: [
      "Serves short link redirects in under 20ms straight from Redis.",
      "Sends click analytics to BullMQ background workers instead of slowing down redirects.",
    ],
    techStack: [
      "Node.js",
      "Express",
      "React",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Firebase",
    ],
    source: "https://github.com/Shobhit070304/Linkly",
    demo: "https://linkly1.vercel.app/",
  },
];

export const codingProfiles = [
  {
    name: "LeetCode",
    note: "1558 rating",
    url: profile.links.leetcode,
  },
  {
    name: "HackerRank",
    url: profile.links.hackerrank,
  },
];

export const recentReads = [
  {
    title: "A Deep Dive into Concurrency in Golang",
    url: "https://medium.com/@shivambhadani_/a-deep-dive-into-concurrency-in-golang-understanding-goroutines-channels-wait-groups-c6a2dc8ee0c4",
  },
  {
    title: "Idempotent Keys: Saving Users from Double Charges",
    url: "https://medium.com/@poojaauma/idempotent-keys-the-tiny-safety-feature-that-saves-users-from-double-charges-3398a0d941b2",
  },
  {
    title:
      "How to Send 1 Million Notifications Without Overwhelming Your System",
    url: "https://medium.com/@codefarm0/system-design-interview-how-would-you-send-1-million-notifications-without-overwhelming-your-5a59b723127d",
  },
];
