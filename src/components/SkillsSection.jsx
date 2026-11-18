import {
  Database,
  Server,
  Cloud,
  Cpu,
  GitBranch,
  Send,
  Sparkles,
  Workflow,
  Network,
} from "lucide-react";

// Clean, monochrome theme-adaptive SVG tech icons
const CppIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8l-4-4-4 4M8 16l4 4 4-4" />
    <path d="M12 4v16" />
    <path d="M19 10v4M17 12h4" />
    <path d="M22 10v4M20 12h4" />
  </svg>
);

const JavaIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

const JsIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M15 8v6a2 2 0 0 1-2 2h-1" />
    <path d="M9 13a2 2 0 0 0 2 2h.5a1.5 1.5 0 0 0 0-3h-1a1.5 1.5 0 0 1 0-3H11a2 2 0 0 1 2 2" />
  </svg>
);

const TsIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7 8h6M10 8v8" />
    <path d="M14 13a2 2 0 0 0 2 2h.5a1.5 1.5 0 0 0 0-3h-1a1.5 1.5 0 0 1 0-3H16a2 2 0 0 1 2 2" />
  </svg>
);

const PostgresIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M12 12v6" />
  </svg>
);

const MongoIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.5 7 6 11 6 15a6 6 0 0 0 12 0c0-4-2.5-8-6-13z" />
    <path d="M12 2v20" />
  </svg>
);

const RedisIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

const NodeIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" />
    <circle cx="12" cy="11" r="2.5" />
  </svg>
);

const DockerIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14h16c.5 0 1-.5 1-1a5 5 0 0 0-9-3 6.5 6.5 0 0 0-4 1.5A3 3 0 0 0 3 13c0 .5.5 1 1 1z" />
    <rect x="5" y="10" width="2" height="2" />
    <rect x="8" y="10" width="2" height="2" />
    <rect x="11" y="10" width="2" height="2" />
    <rect x="8" y="7" width="2" height="2" />
    <path d="M2 17c1.5 2 4.5 2 6 0 1.5 2 4.5 2 6 0 1.5 2 4.5 2 6 0" />
  </svg>
);

const NextIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9 16V8l8 9.5" />
    <path d="M15 8v4" />
  </svg>
);

const skills = [
  { name: "C++", icon: CppIcon },
  { name: "Java", icon: JavaIcon },
  { name: "JavaScript", icon: JsIcon },
  { name: "TypeScript", icon: TsIcon },
  { name: "SQL", icon: Database },
  { name: "Node.js", icon: NodeIcon },
  { name: "Express.js", icon: Server },
  { name: "Next.js", icon: NextIcon },
  { name: "PostgreSQL", icon: PostgresIcon },
  { name: "MongoDB", icon: MongoIcon },
  { name: "Redis", icon: RedisIcon },
  { name: "REST APIs", icon: Network },
  { name: "Docker", icon: DockerIcon },
  { name: "AWS (EC2, S3, Lambda)", icon: Cloud },
  { name: "RAG & LLM APIs", icon: Sparkles },
  { name: "LangChain", icon: Workflow },
  { name: "BullMQ", icon: Cpu },
  { name: "Git", icon: GitBranch },
  { name: "Postman", icon: Send },
];

const SkillsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
      <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
        Technical Skills
      </h2>

      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => {
          const IconComponent = skill.icon;
          return (
            <div
              key={skill.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-card/70 text-foreground border border-border/80 hover:border-foreground/40 hover:bg-accent/70 transition-all duration-150 group shadow-2xs"
            >
              <IconComponent className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              <span>{skill.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
