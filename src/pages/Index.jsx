import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Resume from "../assets/Resume_Shobhit.pdf";
import {
  codingProfiles,
  experiences,
  profile,
  projects,
  skillGroups,
} from "../data/portfolio";

const TABS = [
  { id: "overview", label: "Overview", path: "/" },
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "experience", label: "Experience", path: "/experience" },
  { id: "contact", label: "Contact", path: "/contact" },
];

export default function Index({ initialTab = "overview" }) {
  const navigate = useNavigate();
  const { id: routeProjectId } = useParams();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedProjectId, setSelectedProjectId] = useState(
    routeProjectId || null
  );
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio_theme");
      return saved ? saved === "dark" : true;
    }
    return true;
  });

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSelectedProjectId(routeProjectId || null);
  }, [routeProjectId]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
    }
  }, [isDark]);

  const switchTab = (tabId, projectId = null) => {
    setActiveTab(tabId);
    setSelectedProjectId(projectId);
    if (tabId === "projects" && projectId) {
      navigate(`/projects/${projectId}`);
      return;
    }
    const target = TABS.find((t) => t.id === tabId);
    if (target) {
      navigate(target.path);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  const exp = experiences[0];

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-center">
      {/* Subtle top-center ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_55%_50%_at_50%_0%,rgba(255,255,255,0.045),transparent)] hidden dark:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-5 py-8 sm:px-6">
        {/* ── Top Header & Tabs ── */}
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => switchTab("overview")}
            className="text-left"
          >
            <div className="flex items-center gap-2">
              <h1 className="text-[15px] font-normal tracking-tight text-foreground/90">
                {profile.name}
              </h1>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
                title={profile.availability}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Software Engineer · New Delhi
            </p>
          </button>

          <div className="flex items-center gap-1.5">
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle theme"
              className="rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Underline Tabs */}
        <nav
          aria-label="Sections"
          className="mt-5 flex items-center gap-5 border-b border-border text-xs"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`relative pb-2.5 font-normal transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-px h-px bg-foreground" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Active Tab Content ── */}
        <main className="py-12 sm:py-14">
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Simple, friendly, high-signal bio (3 short paras) */}
              <div className="space-y-3 text-[13.5px] leading-relaxed text-muted-foreground">
                <p>
                  Hey, I&apos;m Shobhit — I like taking things apart to see how
                  they break, then building{" "}
                  <span className="text-foreground/75">backend</span> and{" "}
                  <span className="text-foreground/75">AI</span> tools that
                  don&apos;t.
                </p>
                <p>
                  Give me a cup of coffee and I&apos;m comfortable anywhere —{" "}
                  <span className="text-foreground/75">backend</span>,{" "}
                  <span className="text-foreground/75">system design</span>,{" "}
                  <span className="text-foreground/75">AI</span>, or{" "}
                  <span className="text-foreground/75">frontend</span>.
                  I&apos;m not tied to one language and pick up new work
                  smoothly.
                </p>
                <p>
                  I handle features from start to finish — using{" "}
                  <span className="text-foreground/75">
                    Claude, Codex, and Antigravity
                  </span>{" "}
                  alongside strong basics to ship clean work fast.
                </p>
              </div>

              {/* Experience: how much & where */}
              <div className="border-t border-border/70 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Experience
                  </span>
                  <button
                    type="button"
                    onClick={() => switchTab("experience")}
                    className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Details →
                  </button>
                </div>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  <span className="text-foreground/75">{exp.duration}</span> as{" "}
                  {exp.role} at{" "}
                  <button
                    type="button"
                    onClick={() => switchTab("experience")}
                    className="text-foreground/75 underline underline-offset-4 decoration-border hover:text-foreground hover:decoration-foreground transition-colors"
                  >
                    {exp.company}
                  </button>{" "}
                  <span className="font-mono text-[11px] text-muted-foreground/80">
                    ({exp.period})
                  </span>
                </p>
              </div>

              {/* Stack integrated cleanly on Main tab */}
              <div className="border-t border-border/70 pt-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Stack
                </span>
                <div className="mt-3 divide-y divide-border/50 text-xs">
                  {skillGroups.map((group) => (
                    <div
                      key={group.label}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[120px_1fr] sm:gap-4"
                    >
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {group.label}
                      </span>
                      <span className="text-foreground/75 leading-relaxed">
                        {group.items.join(" · ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "projects" && !selectedProject && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Selected & Personal Work
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Click any project for details
                </span>
              </div>

              <div className="divide-y divide-border/70 border-y border-border/70">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-start justify-between gap-4 py-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => switchTab("projects", project.id)}
                      className="min-w-0 flex-1 text-left group"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="text-[13.5px] font-normal text-foreground group-hover:underline underline-offset-4">
                          {project.title}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {project.subtitle}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {project.oneLiner}
                      </p>
                      <p className="mt-1 truncate font-mono text-[10.5px] text-muted-foreground/80">
                        {project.techStack.slice(0, 6).join(" · ")}
                      </p>
                    </button>

                    <div className="flex shrink-0 items-center gap-2.5 pt-0.5 font-mono text-[11px] text-muted-foreground">
                      <span className="hidden sm:inline text-muted-foreground/70">
                        {project.year}
                      </span>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-foreground transition-colors"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-foreground transition-colors"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "projects" && selectedProject && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => switchTab("projects")}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All projects</span>
                </button>

                <div className="flex items-center gap-3 font-mono text-xs">
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:opacity-80"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {selectedProject.source && (
                    <a
                      href={selectedProject.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="border-t border-border/70 pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-[15px] font-normal text-foreground">
                    {selectedProject.title}
                  </h2>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {selectedProject.subtitle} · {selectedProject.year}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
                  {selectedProject.description}
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-border/70 pt-4">
                {selectedProject.highlights.slice(0, 4).map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
                <span className="text-foreground/75">Stack: </span>
                {selectedProject.techStack.join(" · ")}
              </div>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="space-y-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-border/70 pb-4">
                <div>
                  <h2 className="text-[15px] font-normal text-foreground">
                    {exp.company}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {exp.role} · {exp.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3">
                {exp.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70" />
                    <span>
                      {bullet.parts.map((part, pIdx) =>
                        typeof part === "string" ? (
                          part
                        ) : (
                          <span key={pIdx} className="text-foreground/75">
                            {part.text}
                          </span>
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-5">
              <p className="text-[13px] text-muted-foreground">
                Open to backend, distributed systems, and applied AI roles — or
                just a good conversation about architecture.
              </p>

              <div className="divide-y divide-border/70 border-y border-border/70 text-xs">
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Email
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                    >
                      <span>{profile.email}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Phone
                  </span>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="font-mono text-foreground hover:underline underline-offset-4"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    GitHub
                  </span>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                  >
                    <span>github.com/Shobhit070304</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    LinkedIn
                  </span>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                  >
                    <span>in/shobhit-sharma-17bb4223a</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Coding Profiles
                  </span>
                  <div className="flex flex-wrap justify-end gap-x-3 gap-y-1">
                    {codingProfiles.map((cp) => (
                      <a
                        key={cp.name}
                        href={cp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                      >
                        <span>
                          {cp.name}
                          {cp.note ? ` (${cp.note})` : ""}
                        </span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Location
                  </span>
                  <span className="text-muted-foreground">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ── Minimal Footer Strip ── */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 text-[11px] font-mono text-muted-foreground">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <span>{profile.email}</span>
            {copied ? (
              <Check className="h-3 w-3 text-emerald-500" />
            ) : (
              <Copy className="h-3 w-3 opacity-60" />
            )}
          </button>
          <span>{profile.phone}</span>
        </footer>
      </div>
    </div>
  );
}
