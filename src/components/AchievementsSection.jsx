const achievements = [
  "Ranked in the top 1.5% out of 1.4 lakh+ participants in the CodeKaze 2024 national-level coding contest.",
  "Earned Gold Badge (securing top 1% nationwide) in NPTEL certifications for Programming in Java and OOPs.",
  "Solved 400+ data structures and algorithm problems on LeetCode, GeeksforGeeks, and Coding Ninjas.",
];

const AchievementsSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.35s" }}>
      <h2 className="text-lg font-heading font-medium mb-3">Achievements</h2>
      <ul className="space-y-2">
        {achievements.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AchievementsSection;
