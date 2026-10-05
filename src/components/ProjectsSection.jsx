import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Github, ChevronRight } from "lucide-react";

import LinklyImg from "../assets/linkly.png";
import RelayXImg from "../assets/relayx.png";
import RagImg from "../assets/rag.png";
import BuildScapeImg from "../assets/buildscape.png";
import StoriiImg from "../assets/storii.png";

const projects = [
  {
    id: "buildscape",
    title: "BuildScape",
    subtitle: "Guided Distributed Systems Learning Platform",
    category: "fullstack",
    categoryLabel: "Full Stack & Systems",
    badge: "Distributed Systems",
    description:
      "Guided learning platform for software engineers to master modern distributed systems and production architectures through curated blueprints, structured phase progress, and XP rewards.",
    bullets: [
      "Curated step-by-step blueprints for distributed systems, backend architectures, and real-world tools.",
      "Structured phase-based progress tracking with markdown documentation and code examples.",
      "Google OAuth authentication issuing JWT session tokens with rate limiting and secure HTTP headers.",
      "MongoDB & Mongoose schema design with project enrollment state and XP accumulation tracking.",
    ],
    techStack: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Google OAuth",
      "JWT",
      "Tailwind CSS v4",
    ],
    primaryTags: ["Next.js", "React 19", "TypeScript", "Express", "MongoDB", "OAuth"],
    source: "https://github.com/Shobhit070304/BuildScape",
    demo: "https://buildscape-iota.vercel.app/",
    image: BuildScapeImg,
  },
  {
    id: "storii",
    title: "Storii",
    subtitle: "Editorial Archive & Community Platform",
    category: "fullstack",
    categoryLabel: "Full Stack & Community",
    badge: "Full Stack & Archive",
    description:
      "Editorial archive and community platform designed for sharing lived experiences, quiet habits, and reflections on life themes with anonymous publishing and personal desks.",
    bullets: [
      "Editorial Q&A archive where members post reflective questions and contribute first-hand experiential stories.",
      "Multi-topic categorization, faceted search, and sorting (recent, answered, open).",
      "Option to publish questions or stories anonymously while maintaining verified session state.",
      "'Your Desk' authenticated user space for tracking personal drafts, contributions, and saved stories.",
      "PostgreSQL (Neon Serverless) database powered by raw SQL migrations (001_initial_schema.sql) with startup runner.",
    ],
    techStack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL (Neon)",
      "Raw SQL Migrations",
      "Google OAuth",
      "Zod",
      "Framer Motion",
    ],
    primaryTags: ["React 19", "Vite", "TypeScript", "Express", "PostgreSQL", "Neon"],
    source: "https://github.com/Shobhit070304/storii",
    demo: "https://storii-ten.vercel.app/",
    image: StoriiImg,
  },
  {
    id: "relayx",
    title: "RelayX",
    subtitle: "Distributed Job Processing Platform",
    category: "fullstack",
    categoryLabel: "Full Stack & Systems",
    badge: "Fault-Tolerant Engine",
    description:
      "Stateless distributed background job processing engine leveraging PostgreSQL row-level locking (SKIP LOCKED) to guarantee race-condition-free execution, idempotency, and orphan recovery.",
    bullets: [
      "Stateless workers with PostgreSQL row-level locking to guarantee zero duplicate job runs under concurrent load.",
      "Idempotency keys, exponential backoff with jitter, and up to 3 automatic retries for resilient processing.",
      "Built-in orphan-job reaper to auto-recover jobs from crashed workers with zero manual intervention.",
      "Fully containerized system using Docker for localized multi-worker clustering and testing.",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    primaryTags: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker", "Idempotency"],
    source: "https://github.com/Shobhit070304/distributed-job-platform",
    demo: "https://relayx-gamma.vercel.app/",
    image: RelayXImg,
  },
  {
    id: "linkly",
    title: "Linkly",
    subtitle: "URL Shortener & Analytics Platform",
    category: "fullstack",
    categoryLabel: "Full Stack & Systems",
    badge: "High Performance",
    description:
      "High-performance URL shortener delivering sub-20ms redirect latency via a Redis cache-first lookup layer, with click analytics offloaded asynchronously to BullMQ background workers.",
    bullets: [
      "Sub-20ms redirect latency (cut from 80ms) utilizing a Redis cache-first lookup layer.",
      "Offloaded click analytics to BullMQ background workers, decoupling tracking I/O completely from the critical redirect path.",
      "Hardened with SHA-256 hashed API keys, atomic Base62 short-code generation, and automated health monitoring.",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "React.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Firebase",
    ],
    primaryTags: ["Node.js", "Express.js", "PostgreSQL", "Redis", "BullMQ", "React"],
    source: "https://github.com/Shobhit070304/Linkly",
    demo: "https://linkly1.vercel.app/",
    image: LinklyImg,
  },
  {
    id: "contextiq",
    title: "ContextIQ",
    subtitle: "Hybrid RAG & Semantic Caching Platform",
    category: "ai",
    categoryLabel: "AI & Vector Search",
    badge: "AI & Search",
    description:
      "Enterprise hybrid RAG platform combining pgvector cosine embeddings and full-text search via Reciprocal Rank Fusion (RRF), paired with Redis semantic caching to reduce LLM calls by 40%.",
    bullets: [
      "Hybrid search combining pgvector cosine embeddings with PostgreSQL full-text keyword indexing via RRF.",
      "HNSW indexing and Redis semantic caching, reducing repeat-query latency and external LLM calls by 40%.",
      "FastAPI backend exposing 8+ REST API endpoints and Gemini LLM workflows for grounded context responses.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Docker",
      "Gemini API",
    ],
    primaryTags: ["Python", "FastAPI", "pgvector", "PostgreSQL", "Redis", "Gemini API"],
    source: "https://github.com/Shobhit070304/enterprise-rag",
    demo: "https://enterprise-rag-bay.vercel.app/",
    image: RagImg,
  },
];

const ProjectsSection = () => {
  const [selectedTab, setSelectedTab] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects =
    selectedTab === "all"
      ? projects
      : projects.filter((p) => p.category === selectedTab);

  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <Badge
            variant="secondary"
            className="mb-1 text-[11px] bg-primary text-primary-foreground font-mono px-2 py-0.5"
          >
            Engineering Portfolio
          </Badge>
          <h2 className="text-xl md:text-2xl font-heading font-medium text-foreground">
            Featured Systems &amp; Projects
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Full-stack platforms, distributed systems, and AI-powered architectures.
          </p>
        </div>

        {/* Shadcn Tabs for Filter: All, Full stack, AI/RAG */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-auto">
          <TabsList className="h-8 bg-secondary/70 p-0.5">
            <TabsTrigger value="all" className="text-[11px] h-7 px-3 cursor-pointer">
              All
            </TabsTrigger>
            <TabsTrigger value="fullstack" className="text-[11px] h-7 px-3 cursor-pointer">
              Full Stack
            </TabsTrigger>
            <TabsTrigger value="ai" className="text-[11px] h-7 px-3 cursor-pointer">
              AI / RAG
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* 2-Column Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map((project) => {
          return (
            <Card
              key={project.id}
              className="group overflow-hidden border border-border/80 bg-card hover:border-foreground/30 hover:shadow-md card-hover-lift transition-all flex flex-col justify-between"
            >
              {/* Compact Image Banner */}
              <div
                onClick={() => setActiveModalProject(project)}
                className="w-full h-28 sm:h-32 overflow-hidden bg-muted/20 border-b border-border/60 cursor-pointer relative shrink-0"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              {/* Card Header & Content - Compact */}
              <div className="flex flex-col flex-1 justify-between">
                <CardHeader className="p-3 pb-1">
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <CardTitle className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border/60 shrink-0">
                      {project.badge}
                    </span>
                  </div>
                  <CardDescription className="text-xs text-muted-foreground/90 leading-relaxed mt-1">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-3 pt-0.5 pb-2">
                  <div className="flex flex-wrap gap-1">
                    {project.primaryTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9.5px] px-1.5 py-0.5 rounded bg-secondary/80 text-secondary-foreground font-mono border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>

                {/* Compact Card Footer */}
                <CardFooter className="p-2.5 px-3 border-t border-border/50 flex items-center justify-between text-xs mt-auto">
                  <div className="flex items-center gap-1.5">
                    {project.source && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 h-6 rounded text-[10.5px] font-medium bg-secondary text-secondary-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer border border-border"
                      >
                        <Github className="w-3 h-3" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 h-6 rounded text-[10.5px] font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer shadow-xs"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Architecture Deep Dive Dialog */}
      <Dialog
        open={!!activeModalProject}
        onOpenChange={(open) => !open && setActiveModalProject(null)}
      >
        {activeModalProject && (
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto p-5 sm:p-6 flex flex-col gap-4">
            <DialogHeader className="space-y-1.5 text-left pr-6">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border font-medium">
                  {activeModalProject.badge}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  {activeModalProject.categoryLabel}
                </span>
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-sans font-semibold tracking-tight text-foreground">
                {activeModalProject.title}
                <span className="text-muted-foreground font-normal text-sm sm:text-base block sm:inline sm:ml-2">
                  — {activeModalProject.subtitle}
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-0.5">
                {activeModalProject.description}
              </DialogDescription>
            </DialogHeader>

            {/* Modal Image Preview - strictly in flow with no overlap */}
            <div className="w-full rounded-xl overflow-hidden border border-border/80 bg-muted/10 shrink-0 shadow-xs">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-auto max-h-[300px] object-cover object-top block"
              />
            </div>

            {/* Architectural Highlights */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-foreground tracking-wider font-mono uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>System Highlights &amp; Architecture</span>
              </h4>
              <ul className="text-xs space-y-2 bg-secondary/50 p-3.5 sm:p-4 rounded-xl border border-border/70 leading-relaxed">
                {activeModalProject.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span className="text-foreground/90">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete Tech Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-foreground tracking-wider font-mono uppercase">
                Complete Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-mono border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border/60 mt-1">
              {activeModalProject.source && (
                <Button size="sm" variant="outline" asChild className="gap-1.5 text-xs h-9 px-3.5 cursor-pointer hover:bg-secondary">
                  <a href={activeModalProject.source} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                </Button>
              )}
              {activeModalProject.demo && (
                <Button size="sm" asChild className="gap-1.5 text-xs h-9 px-3.5 cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs">
                  <a href={activeModalProject.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Demo</span>
                  </a>
                </Button>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
