import { Badge } from "@/components/ui/badge";

const skills = [
  "C++",
  "JavaScript",
  "TypeScript",
  "Python",
  "SQL",
  "Node.js",
  "Express.js",
  "FastAPI",
  "React.js",
  "Next.js",
  "Redux",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "AWS (EC2, S3, Lambda)",
  "Docker",
  "GitHub Actions",
  "CI/CD",
  "Git",
  "RESTful APIs",
  "WebSockets",
  "Microservices",
  "Event-Driven Architecture",
];

const SkillsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
      <h2 className="text-lg font-heading font-medium mb-3">Skills</h2>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="px-2.5 rounded-sm py-1 text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            {skill}
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
