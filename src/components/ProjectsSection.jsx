import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import Linkly from "../assets/linkly.png";
import RelayX from "../assets/relayx.png";
import Rag from "../assets/rag.png";

const projects = [
  {
    title: "Linkly – URL Shortener & Analytics Platform",
    description: "Built a high-performance URL shortening and analytics platform with custom aliases, QR codes, and click analytics; achieved a 16× latency reduction (80ms → <5ms) via a Redis cache-first redirect layer. Decoupled analytics I/O from the redirect critical path using BullMQ async workers — processing GeoIP, device, and referrer data with zero latency impact. Hardened with SHA-256 hashed API keys, atomic Base62 short-code generation, and automated health monitoring flagging broken links after 3 consecutive failures.",
    tags: ["TypeScript", "Node.js", "Express.js", "React.js", "PostgreSQL", "Redis", "BullMQ", "Firebase"],
    source: "https://github.com/Shobhit070304/Linkly",
    demo: "https://linkly1.vercel.app/",
    image: Linkly,
  },
  {
    title: "RelayX – Distributed Job Processing Platform",
    description: "Built a fault-tolerant distributed job engine running across horizontally scalable stateless workers, using PostgreSQL as the sole coordination layer — eliminating the need for a dedicated message broker. Achieved race-condition-free job claiming via SELECT FOR UPDATE SKIP LOCKED; designed exponential backoff with jitter and an orphan reaper to recover jobs from crashed workers. Enforced idempotency keys to guarantee exactly-once job submission under network retries.",
    tags: ["TypeScript", "Node.js", "Express.js", "Next.js", "PostgreSQL", "Redis", "Docker"],
    source: "https://github.com/Shobhit070304/distributed-job-platform",
    demo: null,
    image: RelayX,
  },
  {
    title: "Enterprise RAG – Hybrid Search & Semantic Caching Engine",
    description: "Built an enterprise-grade RAG engine with hybrid search (pgvector + full-text search) via Reciprocal Rank Fusion (RRF) and two-tier semantic caching to reduce latency.",
    tags: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "pgvector", "Redis", "Docker", "Gemini API"],
    source: "https://github.com/Shobhit070304/enterprise-rag",
    demo: null,
    image: Rag,
  },
];


const ProjectsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <div className="text-center mb-6">
        <Badge variant="secondary" className="mb-2 text-xs bg-primary text-primary-foreground">
          Backend & Full Stack
        </Badge>
        <h2 className="text-2xl font-heading font-medium mb-2">
          Things I've Built
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Production-grade systems with REST APIs, caching layers, auth, and database design.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="group overflow-hidden rounded-lg border border-border bg-card hover:shadow-md hover:border-border/80 transition-all duration-200">
            <div className="aspect-video overflow-hidden bg-muted">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-heading font-medium mb-1">{project.title}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3">
                {project.source && (
                  <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="w-3 h-3" />
                    Source
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <ExternalLink className="w-3 h-3" />
                    Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
