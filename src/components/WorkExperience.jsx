import MrikalLogo from "../assets/mrikal.png";
import { MapPin } from "lucide-react";


const experiences = [
  {
    company: "Mrikal",
    role: "Full Stack Intern",
    location: "Gurugram, India",
    period: "Jan 2026 – Jun 2026",
    logo: MrikalLogo,
    highlights: [
      "Fixed critical data-sync bugs across 3 core modules (appointments, billing, prescriptions), removing duplicate and stale records from live production data.",
      "Re-architected the billing queue into an event-driven pipeline, decoupling 3+ microservices so the platform stayed up with zero downtime during downstream failures.",
      "Designed and built REST APIs in Node.js for the 3 core modules, with input validation and clear error handling so the frontend team could integrate without rework.",
      "Built the admin portal’s role-based access control (RBAC), OTP verification, and bulk Excel import/export, cutting manual approval effort by 70%.",
      "Optimized slow SQL queries with targeted indexing, reducing API response time by 60% during peak traffic hours.",
      "Designed an LLM-powered enrichment pipeline that auto-generated profile summaries, reducing manual data entry by 50%.",
      "Deployed and monitored backend services on AWS (Lambda, Cloudwatch), and used logs to trace and fix production issues faster.",
      "Worked in an Agile team, using Git and code reviews to ship features across the full SDLC.",
    ],
  },
];

const WorkExperience = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <span>Work Experience</span>
        </h2>
        <span className="text-xs text-muted-foreground font-mono">
          Production Systems
        </span>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="p-4 rounded-xl border border-border bg-card/60 backdrop-blur-sm card-hover-lift transition-all"
          >
            <div className="flex items-start gap-3.5 mb-3">
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                className="w-10 h-10 rounded-lg object-cover border border-border bg-background p-0.5 shrink-0 shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                      {exp.company}
                    </h3>
                    <p className="text-xs font-medium text-foreground/85">{exp.role}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground shrink-0">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 opacity-70" />
                      {exp.location}
                    </span>
                    <span className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-medium">
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="text-xs text-muted-foreground leading-relaxed space-y-2 mt-2 border-t border-border/50 pt-3">
              {exp.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
