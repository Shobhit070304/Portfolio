const metrics = [
  { value: "40%", label: "Backend throughput improvement" },
  { value: "10+", label: "Admin hours saved per week" },
  { value: "100+", label: "Concurrent requests handled" },
  { value: "400+", label: "DSA problems solved" },
];

const ImpactMetricsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
      <h2 className="text-lg font-heading font-medium mb-3">
        Impact in Numbers
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="text-center p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors"
          >
            <p className="text-2xl font-heading font-medium text-foreground mb-1">
              {metric.value}
            </p>
            <p className="text-[11px] text-muted-foreground leading-tight">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImpactMetricsSection;
