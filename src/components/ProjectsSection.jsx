import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import Linkly from "../assets/linkly.png";
import RelayX from "../assets/relayx.png";


const projects = [
  {
    title: "RelayX",
    description: "Distributed job processing platform with concurrent workers capable of processing 500+ jobs/hour, enabling reliable asynchronous task execution through PostgreSQL-backed queues. Implements row-level locking, transactional queue processing, exponential backoff retries, and dead-letter queues to eliminate duplicate execution and improve fault tolerance; containerized with Docker.",
    tags: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Redis", "Docker"],
    source: "https://github.com/Shobhit070304/distributed-job-platform",
    demo: null,
    image: RelayX,
  },
  {
    title: "Linkly",
    description: "URL shortening platform with authentication, custom aliases, QR code generation, and analytics dashboards. Optimized redirects using a Redis caching layer, reducing latency from 80ms to <5ms (16x faster). Integrated BullMQ background workers for async click analytics, bot detection, and preview generation across 10+ social platforms.",
    tags: ["TypeScript", "Node.js", "Express.js", "React.js", "PostgreSQL", "Redis", "BullMQ"],
    source: "https://github.com/Shobhit070304/Linkly",
    demo: "https://linkly1.vercel.app/",
    image: Linkly,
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
                <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="w-3 h-3" />
                  Source
                </a>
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
