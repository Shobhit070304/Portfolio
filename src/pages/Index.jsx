import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Photo from "../assets/photo.png";
import Resume from "../assets/Resume_Shobhit.pdf";
import {
  assets,
  codingProfiles,
  experiences,
  profile,
  projects,
  recentReads,
  skillGroups,
} from "../data/portfolio";

const TABS = [
  { id: "overview", label: "Overview", path: "/" },
  { id: "experience", label: "Experience", path: "/experience" },
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "contact", label: "Contact", path: "/contact" },
];

const HIGHLIGHT_CLASS =
  "rounded-[3px] bg-lime-300/45 px-1 py-[0.5px] text-neutral-900 dark:bg-lime-400/[0.12] dark:text-lime-200/90";

const MediumBadge = ({ className = "h-3.5 w-3.5" }) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-border/70 bg-black ${className}`}
  >
    <img
      src={assets.mediumLogo}
      alt=""
      aria-hidden="true"
      className="h-full w-full scale-[3.6] object-cover object-center"
    />
  </span>
);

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

      <div className="relative z-10 mx-auto w-full max-w-2xl px-5 py-5 sm:px-6 sm:py-6">
        {/* ── Top Header & Tabs ── */}
        <header className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => switchTab("overview")}
              className="text-left"
            >
              <div className="flex items-center gap-2">
                <h1 className="text-[15px] font-semibold tracking-tight text-foreground/95">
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

            <div className="mt-2.5 flex items-center gap-1.5">
              <a
                href={Resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-normal text-neutral-950 transition-colors hover:bg-neutral-200"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>

              <span className="mx-1 h-3.5 w-px bg-border" aria-hidden="true" />

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle theme"
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => switchTab("overview")}
            aria-label={profile.name}
            className="shrink-0"
          >
            <img
              src={Photo}
              alt={profile.name}
              className="h-14 w-14 sm:h-[68px] sm:w-[68px] rounded-xl border border-border/80 bg-white object-cover object-top"
            />
          </button>
        </header>

        {/* Underline Tabs */}
        <nav
          aria-label="Sections"
          className="mt-4 flex items-center gap-5 border-b border-border text-xs"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`relative pb-2 font-normal transition-colors ${isActive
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
        <main className="py-5 sm:h-[560px]">
          {activeTab === "overview" && (
            <div className="space-y-4">
              {/* Simple, friendly, high-signal bio (3 short paras) */}
              <div className="space-y-2 text-[13px] leading-relaxed text-muted-foreground">
                <p>
                  Hey, I&apos;m Shobhit — I like taking things apart to see how
                  they break, then building{" "}
                  <span className={HIGHLIGHT_CLASS}>backend</span> and{" "}
                  <span className={HIGHLIGHT_CLASS}>AI</span> tools that
                  don&apos;t.
                </p>
                <p>
                  Give me a cup of coffee and I&apos;m comfortable anywhere —{" "}
                  <span className={HIGHLIGHT_CLASS}>backend</span>,{" "}
                  <span className={HIGHLIGHT_CLASS}>system design</span> or{" "}
                  <span className={HIGHLIGHT_CLASS}>AI</span>. I&apos;m not
                  tied to one language and pick up new work smoothly.
                </p>
                <p>
                  I handle features from start to finish — using{" "}
                  <span className={HIGHLIGHT_CLASS}>
                    Claude, Codex, and Antigravity
                  </span>{" "}
                  alongside strong basics to ship clean work fast.
                </p>
              </div>

              {/* Experience: how much & where */}
              <div className="border-t border-border/70 pt-3.5">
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
                <p className="mt-1 text-[13px] text-muted-foreground">
                  <span className="text-foreground/75">{exp.duration}</span> as{" "}
                  {exp.role} at{" "}
                  <button
                    type="button"
                    onClick={() => switchTab("experience")}
                    className="inline-flex items-center gap-1.5 text-foreground/75 underline underline-offset-4 decoration-border hover:text-foreground hover:decoration-foreground transition-colors"
                  >
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="h-3.5 w-3.5 rounded-full object-cover"
                    />
                    <span>{exp.company}</span>
                  </button>{" "}
                  <span className="font-mono text-[11px] text-muted-foreground/80">
                    ({exp.period})
                  </span>
                </p>
              </div>

              {/* Stack integrated cleanly on Main tab */}
              <div className="border-t border-border/70 pt-3.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Stack
                </span>
                <div className="mt-1.5 divide-y divide-border/50 text-xs">
                  {skillGroups.map((group) => (
                    <div
                      key={group.label}
                      className="grid grid-cols-1 gap-0.5 py-1.5 sm:grid-cols-[100px_1fr] sm:gap-3"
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

              {/* Recent Reads */}
              <div className="border-t border-border/70 pt-3.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Recent Reads
                  </span>
                  <a
                    href={profile.links.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <MediumBadge className="h-3.5 w-3.5" />
                    <span>Medium</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <ul className="mt-1.5 divide-y divide-border/50 text-xs">
                  {recentReads.map((article) => (
                    <li key={article.url}>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground group"
                      >
                        <span className="truncate text-foreground/75 group-hover:text-foreground">
                          {article.title}
                        </span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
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
                    className="flex items-start justify-between gap-4 py-3"
                  >
                    <button
                      type="button"
                      onClick={() => switchTab("projects", project.id)}
                      className="flex min-w-0 flex-1 items-start gap-3 text-left group"
                    >
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className={`mt-0.5 h-7 w-7 shrink-0 rounded-md object-contain ${project.logoBg}`}
                      />
                      <div className="min-w-0 flex-1">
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
                      </div>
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
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={selectedProject.logo}
                      alt={`${selectedProject.title} logo`}
                      className={`h-8 w-8 shrink-0 rounded-lg object-contain ${selectedProject.logoBg}`}
                    />
                    <div className="min-w-0">
                      <h2 className="text-[15px] font-normal text-foreground">
                        {selectedProject.title}
                      </h2>
                      <p className="font-mono text-[11px] text-muted-foreground truncate">
                        {selectedProject.subtitle} · {selectedProject.year}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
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
              <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="h-8 w-8 shrink-0 rounded-full border border-border/80 object-cover"
                  />
                  <div>
                    <h2 className="text-[15px] font-normal text-foreground">
                      {exp.company}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {exp.role} · {exp.location}
                    </p>
                  </div>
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
                          <span key={pIdx} className={HIGHLIGHT_CLASS}>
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
            <div className="space-y-6">
              {/* Direct */}
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Direct
                </span>
                <div className="mt-2 divide-y divide-border/70 border-y border-border/70 text-xs">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <Mail className="h-3.5 w-3.5 opacity-70" />
                      <span>Email</span>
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

                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <Phone className="h-3.5 w-3.5 opacity-70" />
                      <span>Phone</span>
                    </span>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="font-mono text-foreground hover:underline underline-offset-4"
                    >
                      {profile.phone}
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 opacity-70" />
                      <span>Location</span>
                    </span>
                    <span className="text-muted-foreground">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Socials & Writing */}
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Socials &amp; Writing
                </span>
                <div className="mt-2 divide-y divide-border/70 border-y border-border/70 text-xs">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <Github className="h-3.5 w-3.5 opacity-70" />
                      <span>GitHub</span>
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

                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <Linkedin className="h-3.5 w-3.5 opacity-70" />
                      <span>LinkedIn</span>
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

                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <MediumBadge className="h-3.5 w-3.5" />
                      <span>Medium</span>
                    </span>
                    <a
                      href={profile.links.medium}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                    >
                      <span>medium.com/@sharmashobhit1000</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Coding Profiles */}
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Coding Profiles
                </span>
                <div className="mt-2 divide-y divide-border/70 border-y border-border/70 text-xs">
                  {codingProfiles.map((cp) => (
                    <div
                      key={cp.name}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                        <Code2 className="h-3.5 w-3.5 opacity-70" />
                        <span>{cp.name}</span>
                      </span>
                      <a
                        href={cp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                      >
                        <span>{cp.note || "Profile"}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
