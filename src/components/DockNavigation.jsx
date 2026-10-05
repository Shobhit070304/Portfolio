import { Home, Github, Linkedin, Sun, Moon, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import Resume from "../assets/Resume_Shobhit.pdf";

const DockNavigation = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const navItems = [
    { icon: Home, href: "#", label: "Home" },
    { icon: FileText, href: Resume, label: "Resume", isNewTab: true },
    { icon: Github, href: "https://github.com/Shobhit070304", label: "GitHub", isNewTab: true },
    { icon: Linkedin, href: "https://www.linkedin.com/in/shobhit-sharma-17bb4223a/", label: "LinkedIn", isNewTab: true },
  ];

  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 px-3 py-1.5 bg-card/85 backdrop-blur-md border border-border/80 rounded-full shadow-lg hover:shadow-xl transition-all">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center">
              <a
                href={item.href}
                target={item.isNewTab ? "_blank" : undefined}
                rel={item.isNewTab ? "noopener noreferrer" : undefined}
                className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent/80 transition-all duration-150 relative group cursor-pointer"
                aria-label={item.label}
              >
                <Icon className="w-4 h-4" />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[10px] font-medium bg-popover text-popover-foreground border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xs">
                  {item.label}
                </span>
              </a>

              {/* Divider after Home and Resume */}
              {(index === 0 || index === 1) && (
                <div className="w-px h-4 bg-border/60 mx-0.5" />
              )}
            </div>
          );
        })}

        <div className="w-px h-4 bg-border/60 mx-0.5" />

        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent/80 transition-all duration-150 relative group cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[10px] font-medium bg-popover text-popover-foreground border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xs">
            {isDark ? "Light Mode" : "Dark Mode"}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default DockNavigation;
