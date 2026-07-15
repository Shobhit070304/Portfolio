import MrikalLogo from "../assets/mrikal.png";
import CodsoftLogo from "../assets/codsoft.png";

const experiences = [
  {
    company: "Mrikal",
    role: "Full Stack Intern",
    period: "Jan 2026 – Jun 2026",
    logo: MrikalLogo,
    description: [
      "Resolved critical database synchronization and data persistence issues across patient workflows, improving production reliability by 25% for appointments, billing, prescriptions, and admin services.",
      "Engineered event-driven backend workflows to decouple billing and queue services, reducing inter-service dependencies and improving request-handling throughput by 30% under production workloads.",
      "Implemented secure RBAC, OTP verification, and bulk Excel import/export workflows with validation for the admin portal, accelerating approval lifecycles and reducing verification turnaround time by 40%.",
      "Optimized SQL queries, database indexing, and application state management by eliminating redundant operations, improving query performance by 30% under high-load scenarios.",
      "Built a cost-efficient LLM-powered data enrichment pipeline to automate profile summarization and external data aggregation, reducing API costs by 15% while improving data quality and scalability.",
    ],
  },
  {
    company: "CodSoft",
    role: "Frontend Developer Intern",
    period: "Jan 2024 – Feb 2024",
    logo: CodsoftLogo,
    description: [
      "Developed a full-stack hotel booking platform with REST APIs, JWT authentication, MongoDB, and React, enabling hotel search and reviews across 50+ hotel listings.",
      "Optimized backend performance through MongoDB indexing and efficient API design while improving frontend performance using lazy loading, reusable components, and state management for a smoother user experience.",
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
