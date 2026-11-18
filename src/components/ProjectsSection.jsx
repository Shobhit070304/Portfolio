import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

import BuildScapeImg from "../assets/buildscape.png";
import RelayXImg from "../assets/relayx.png";
import LoopDeskImg from "../assets/loopdesk.png";
import StoriiImg from "../assets/storii.png";
import LinklyImg from "../assets/linkly.png";

const projects = [
  {
    id: "buildscape",
    title: "BuildScape",
    subtitle: "Developer Learning Platform",
    description:
      "BuildScape is a developer learning platform where engineers follow structured tracks to master production architectures, complete milestones, and build a verifiable portfolio.",
    techStack: ["Next.js", "TypeScript", "Express", "MongoDB", "Redis", "OAuth", "SSE"],
    source: "https://github.com/Shobhit070304/BuildScape",
    demo: "https://buildscapee.vercel.app/",
    image: BuildScapeImg,
  },
  {
    id: "relayx",
    title: "RelayX",
    subtitle: "Background Job Processing Engine",
    description:
      "RelayX is a distributed background job engine pairing Redis for fast dispatch with PostgreSQL for durable audit logging, with built-in idempotency, retries, and a real-time ops console.",
    techStack: ["Node.js", "TypeScript", "Express", "Redis", "BullMQ", "PostgreSQL", "Next.js", "SSE"],
    source: "https://github.com/Shobhit070304/distributed-job-platform",
    demo: "https://relayyx.vercel.app/",
    image: RelayXImg,
  },
  {
    id: "loopdesk",
    title: "Loopdesk",
    subtitle: "Autonomous Support & Policy Copilot",
    description:
      "Loopdesk is an AI support platform that drafts email replies grounded in your policy documents, with a human review queue before anything gets sent.",
    techStack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "pgvector", "Redis", "LLM"],
    source: "https://github.com/Shobhit070304/Loopdesk",
    demo: "https://loopdeskx.vercel.app/",
    image: LoopDeskImg,
  },
  {
    id: "storii",
    title: "Storii",
    subtitle: "Editorial Archive & Community Platform",
    category: "fullstack",
    description:
      "Storii is a community platform for sharing lived experiences, where users post questions, contribute anonymous stories, and manage their own personal desk.",
    techStack: ["React 19", "TypeScript", "Express", "PostgreSQL", "Neon", "Google OAuth", "Zod"],
    source: "https://github.com/Shobhit070304/storii",
    demo: "https://storii-ten.vercel.app/",
    image: StoriiImg,
  },
  {
    id: "linkly",
    title: "Linkly",
    subtitle: "URL Shortener & Analytics Platform",
    description:
      "Linkly is a URL shortener delivering sub-20ms redirects via Redis caching, with click analytics offloaded to background workers so the redirect path stays fast.",
    techStack: ["Node.js", "Express.js", "React", "PostgreSQL", "Redis", "BullMQ", "Firebase"],
    source: "https://github.com/Shobhit070304/Linkly",
    demo: "https://linkly1.vercel.app/",
    image: LinklyImg,
  },
];

const ProjectsSection = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">Projects</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Full-stack systems, distributed engines, and AI-powered platforms.
        </p>
      </div>

      {/* Project list */}
      <div>
        {projects.map((project, idx) => {
          const isOpen = expanded === project.id;
          const isLast = idx === projects.length - 1;
          return (
            <div
              key={project.id}
              className={`border-t border-border/70 ${isLast ? "border-b border-border/70" : ""}`}
            >
              {/* Row */}
              <button
                onClick={() => setExpanded(isOpen ? null : project.id)}
                className="w-full flex items-center gap-4 py-4 text-left cursor-pointer group"
              >
                {/* Title + subtitle + tags */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-foreground">
                      {project.title}
                    </span>
                    <span className="text-xs text-muted-foreground hidden sm:block">
                      — {project.subtitle}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {project.techStack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground font-mono border border-border/40"
                      >
                        {t}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground font-mono border border-border/40">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Links */}
                <div
                  className="flex items-center gap-1.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                      aria-label="Live demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Chevron */}
                <svg
                  className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded detail */}
              {isOpen && (
                <div className="pb-5">
                  <div className="rounded-xl overflow-hidden border border-border/60 mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-40 sm:h-52 object-cover object-top"
                    />
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="text-[10.5px] px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-mono border border-border/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {project.source && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-accent transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        View Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground text-background text-xs font-medium hover:bg-foreground/90 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
