import { GraduationCap } from "lucide-react";

const education = [
    {
        institution: "Jamia Hamdard University",
        degree: "B.Tech in Computer Science and Engineering",
        period: "Sep. 2021 – May 2025",
        location: "New Delhi, India",
        cgpa: "CGPA: 8.0 / 10.0",
        coursework: "Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, System Design Basics.",
    },
];


const EducationSection = () => {
    return (
        <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-lg font-heading font-medium mb-3">Education</h2>
            <div className="space-y-4">
                {education.map((edu) => (
                    <div key={edu.institution} className="flex gap-3 p-3 -mx-2 rounded-lg hover:bg-accent/50 transition-colors border border-transparent hover:border-border">
                        <div className="mt-1">
                            <div className="p-2 rounded-full bg-primary/10 text-primary">
                                <GraduationCap className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <div>
                                    <h3 className="text-sm font-medium text-foreground">
                                        {edu.institution}
                                    </h3>
                                    <p className="text-xs text-muted-foreground font-medium">{edu.degree}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className="text-xs text-muted-foreground whitespace-nowrap bg-secondary px-2 py-0.5 rounded-full">
                                        {edu.period}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {edu.location}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {edu.cgpa}
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                <span className="font-medium text-foreground/70">Relevant Coursework: </span>
                                {edu.coursework}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default EducationSection;
