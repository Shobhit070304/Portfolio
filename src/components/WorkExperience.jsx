import MrikalLogo from "../assets/mrikal.png";
import CodsoftLogo from "../assets/codsoft.png";

const experiences = [
  {
    company: "Mrikal",
    role: "Full Stack Intern",
    period: "Jan 2026 – Present",
    logo: MrikalLogo,
    description: [
      "Resolved critical database synchronization and persistence inconsistencies in patient workflows, strengthening production reliability by 25% across appointments, billing, prescriptions, and administrative microservices.",
      "Engineered decoupled backend processing flows using event-driven design to isolate billing and queue services, reducing inter-service dependency and enhancing request-handling throughput by 30% under heavy production traffic workloads.",
      "Implemented secure admin moderation systems with role-based access control (RBAC), verification pipelines, and bulk data operations, accelerating user approval lifecycles and reducing verification turnaround times by 40%.",
      "Optimized data ingestion and search workflows by refactoring SQL query indexes and state logic, eliminating redundant operations to increase overall system query performance by 30% under heavy load.",
      "Designed a cost-efficient AI processing pipeline for automated profile enrichment, leveraging LLMs to aggregate external information and summarize records while decreasing AI execution expenses by 15% under scalability constraints.",
    ],
  },
  {
    company: "Codsoft",
    role: "Backend Developer Intern",
    period: "Jan 2024 – Feb 2024",
    logo: CodsoftLogo,
    description: [
      "Designed and built reliable RESTful APIs for a responsive hotel review platform using Express.js and MongoDB, ensuring fast data retrieval across 50+ property listings.",
      "Implemented secure JWT authentication and optimized database structures for search endpoints, smoothly supporting over 100 daily active users without compromising performance.",
    ],
  },
];

const WorkExperience = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-lg font-heading font-medium mb-3">Work Experience</h2>
      <div className="space-y-4">
        {experiences.map((exp) => (
          <div key={exp.company} className="flex gap-3 p-3 -mx-2 rounded-lg hover:bg-accent/50 transition-colors border border-transparent hover:border-border">
            <div className="mt-1">
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                className="w-9 h-9 rounded-full object-cover border border-border"
              />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="text-sm font-medium text-foreground">
                    {exp.company}
                  </h3>
                  <p className="text-xs text-muted-foreground font-medium">{exp.role}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap bg-secondary px-2 py-0.5 rounded-full">
                  {exp.period}
                </span>
              </div>
              <ul className="text-xs text-muted-foreground mt-2 leading-relaxed space-y-1.5">
                {exp.description.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
