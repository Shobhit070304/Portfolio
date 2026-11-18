import { Code2, Terminal, Cpu, Trophy, ExternalLink } from "lucide-react";

const profiles = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/sharmashobhit1000/",
    icon: Code2,
    detail: "500+ Solved",
  },
  {
    name: "GeeksforGeeks",
    url: "https://auth.geeksforgeeks.org/user/Shobhit070304/",
    icon: Terminal,
    detail: "Practice & Contests",
  },
  {
    name: "Coding Ninjas",
    url: "https://www.codingninjas.com/codestudio/profile/Shobhit070304",
    icon: Cpu,
    detail: "CodeStudio",
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/sharmashobhit102",
    icon: Trophy,
    detail: "Problem Solving",
  },
];

const ProfileLinksSection = () => {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <h2 className="text-xl font-heading font-semibold mb-3 text-foreground">
        Competitive &amp; Coding Profiles
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {profiles.map((profile) => {
          const IconComponent = profile.icon;
          return (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-lg border border-border/80 bg-card/60 hover:bg-accent/70 hover:border-foreground/30 card-hover-lift transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2 min-w-0">
                <IconComponent className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                <span className="text-xs font-medium text-foreground truncate">
                  {profile.name}
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-foreground opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-1" />
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default ProfileLinksSection;
