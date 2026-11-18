const achievements = [
  "Ranked in the top 1.5% among 1.4 lakh+ participants in CodeKaze 2024, a national-level coding contest.",
  "Earned Gold Badge in NPTEL certifications for Programming in Java and OOPs, ranking in the top 1% nationwide.",
  "Solved 500+ DSA problems across LeetCode, GeeksforGeeks, and Coding Ninjas.",
];

const AchievementsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.35s" }}>
      <h2 className="text-xl font-heading font-semibold mb-3 text-foreground">
        Achievements
      </h2>
      <ul className="space-y-2.5">
        {achievements.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2.5 text-xs leading-relaxed"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span className="text-muted-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AchievementsSection;
