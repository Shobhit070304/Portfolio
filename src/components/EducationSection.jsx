import { GraduationCap, MapPin } from "lucide-react";

const education = [
  {
    institution: "Jamia Hamdard University",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Sep 2021 – May 2025",
    location: "New Delhi, India",
    cgpa: "CGPA: 8.0/10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
      "System Design",
    ],
  },
];

const EducationSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
      <h2 className="text-xl font-heading font-semibold mb-3 text-foreground">
        Education
      </h2>
      <div className="space-y-4">
        {education.map((edu) => (
          <div
            key={edu.institution}
            className="p-4 rounded-xl border border-border bg-card/60 backdrop-blur-sm card-hover-lift transition-all"
          >
            <div className="flex items-start gap-3.5 mb-2.5">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/15 shrink-0 mt-0.5">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {edu.institution}
                    </h3>
                    <p className="text-xs font-medium text-foreground/80">
                      {edu.degree}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground shrink-0">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 opacity-70" />
                      {edu.location}
                    </span>
                    <span className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-medium">
                      {edu.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-foreground/90 pl-11 mb-2">
              <span className="px-2 py-0.5 rounded bg-muted/60 text-[11px] font-mono">
                {edu.cgpa}
              </span>
            </div>

            <div className="text-xs text-muted-foreground leading-relaxed pl-11 border-t border-border/40 pt-2.5">
              <span className="font-medium text-foreground/80">Coursework: </span>
              <span>{edu.coursework.join(", ")}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
