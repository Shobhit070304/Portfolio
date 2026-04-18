const highlights = [
  "Designing and building RESTful APIs with Node.js, Express, FastAPI, and Spring Boot.",
  "Working with MongoDB, MySQL, and Redis — schema design, caching, and query optimization.",
  "Building serverless pipelines on AWS Lambda for automation and data processing.",
  "Implementing authentication and security — JWT, Firebase Auth, rate limiting, and input validation.",
];

const BackendHighlightsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
      <h2 className="text-lg font-heading font-medium mb-3">
        What I Focus On
      </h2>
      <ul className="space-y-2">
        {highlights.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BackendHighlightsSection;
