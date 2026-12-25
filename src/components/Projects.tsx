"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ExternalLink,
    Github,
    Cpu,
    Server,
    Terminal,
    Boxes,
    GitBranch,
    ShieldCheck,
    Activity,
    Layers,
    Sparkles,
    Cloud,
    FileText,
    Binary,
    ChevronDown,
    ChevronUp,
    CalendarDays,
    Search,
    X
} from "lucide-react";

type ProjectCategory = "all" | "core" | "devops";

interface ProjectItem {
    id: string;
    title: string;
    tagline: string;
    category: "core" | "devops";
    badge: string;
    icon: typeof Cpu;
    description: string;
    infraTags: string[];
    aiCoreTags: string[];
    points: string[];
    links: {
        github?: string;
        demo?: string;
    };
    featuredInAll?: boolean;
}

const projects: ProjectItem[] = [
    {
        id: "smart-timetable",
        title: "Smart Timetable Management System",
        tagline: "Academic scheduling and constraint solving",
        category: "core",
        badge: "Scheduling",
        icon: CalendarDays,
        description: "A timetable scheduling application with a Next.js frontend, FastAPI backend and OR-Tools constraint solver. Institutional acceptance remains in progress.",
        infraTags: ["FastAPI", "PostgreSQL", "Redis", "Celery"],
        aiCoreTags: ["Next.js", "OR-Tools", "CP-SAT"],
        points: ["Academic master data, CP-SAT scheduling, background jobs and indexed validation for proposed changes.", "Institution-scoped context and PostgreSQL RLS migrations are present; deployment isolation and institutional acceptance remain separate verification gates."],
        links: {demo:"/projects/smart-timetable"},
        featuredInAll: true,
    },
    {
        id: "aura-bank",
        title: "Aura Bank",
        tagline: "Fintech Platform & Enterprise SRE Ecosystem",
        category: "core",
        badge: "Fintech & SRE",
        icon: Server,
        description:
            "Digital banking project with an AI service, infrastructure configuration and a seven-stage Jenkins pipeline.",
        infraTags: ["Jenkins CI/CD", "Terraform", "Helm", "Prometheus", "Docker"],
        aiCoreTags: ["React 19", "Node.js", "PostgreSQL", "TF-IDF ML"],
        points: [
            "Jenkinsfile defines checkout, checks, tests, image builds and later inspection and deployment steps; several checks are non-blocking.",
            "The repository includes Terraform configuration, Helm charts and monitoring files.",
        ],
        links: {
            github: "https://github.com/9046balaji/bank-management-system",
            demo: "/projects/aura-bank",
        },
        featuredInAll: true,
    },
    {
        id: "chitravyn-studio",
        title: "Chitravyn Studio",
        tagline: "Local video automation and review tooling",
        category: "core",
        badge: "Work in progress",
        icon: Cpu,
        description: "A local video-processing toolkit with transcription, captioning, tracking and private review workflows. Professional quality and release gates remain open.",
        infraTags: ["Python", "FFmpeg", "Local processing"],
        aiCoreTags: ["Speech recognition", "Caption alignment", "Tracking"],
        points: ["Source includes video-processing workers and guarded GPU paths; acceleration varies by workload.", "Multilingual alignment and editorial quality remain under evaluation. No production-readiness or benchmark claim."],
        links: {},
        featuredInAll: true,
    },
    // --- TOP HIGHLIGHTS FOR INITIAL DISPLAY ---
    {
        id: "heartguard-ai",
        title: "HeartGuard AI",
        tagline: "Heart health research assistant",
        category: "core",
        badge: "AI & Healthcare",
        icon: Activity,
        description:
            "A heart health research project with agent orchestration, document retrieval and a local medical language model.",
        infraTags: ["FastAPI", "PostgreSQL", "Docker", "ChromaDB"],
        aiCoreTags: ["LangGraph", "MedGemma 4B", "TurboQuant", "Self-RAG"],
        points: [
            "The repository includes LangGraph orchestration and MedGemma configuration.",
            "Retrieval and self-evaluation are research features, not independent clinical validation.",
        ],
        links: {
            github: "https://github.com/9046balaji/Heart",
            demo: "/projects/heartguard-ai",
        },
        featuredInAll: true,
    },
    {
        id: "docker-orchestration",
        title: "Docker Multi-Stage & Orchestration",
        tagline: "Multi-Stage Builds & Distributed Stacks",
        category: "devops",
        badge: "Docker & Compose",
        icon: Boxes,
        description:
            "Docker learning guides and example applications, including Go, Node.js and Spring PetClinic container configurations.",
        infraTags: ["Docker Multi-Stage", "Docker Compose", "Nginx Alpine", "Networking"],
        aiCoreTags: ["Go Binaries", "Express Runtime", "PostgreSQL"],
        points: [
            "Includes multi-stage Dockerfile examples for Go and Node.js.",
            "Includes Compose examples alongside documentation on containers and networking.",
        ],
        links: {
            github: "https://github.com/9046balaji/Docker",
        },
        featuredInAll: true,
    },
    {
        id: "pdf-tools",
        title: "PDF Tools",
        tagline: "Document processing and task queues",
        category: "core",
        badge: "Distributed Systems",
        icon: FileText,
        description:
            "PDF utilities with a Flask interface and FastAPI endpoints, including background processing with Celery and Redis.",
        infraTags: ["Celery Queues", "Redis", "Render YAML"],
        aiCoreTags: ["FastAPI", "Flask", "Tesseract OCR", "Python Async"],
        points: [
            "Distributed task queues (Celery + Redis) offloading heavy OCR, transformations, and compression to background workers.",
            "Includes a task-status endpoint for checking conversion progress.",
        ],
        links: {
            github: "https://github.com/9046balaji/Pdf-Tools",
            demo: "/projects/pdf-tools",
        },
        featuredInAll: true,
    },
    {
        id: "jenkins-remoting",
        title: "Distributed Jenkins Remoting Cluster",
        tagline: "Master-Agent CI/CD Infrastructure over SSH",
        category: "devops",
        badge: "Jenkins CI/CD",
        icon: Cloud,
        description:
            "Dockerized enterprise Jenkins controller and worker agent cluster communicating over SSH remoting, configured with automated workspace sanitization, JDK 17, Gradle 8.5, and automated JUnit test analytics.",
        infraTags: ["Jenkins Controller", "SSH Remoting", "Docker Agent", "CI/CD"],
        aiCoreTags: ["Gradle 8.5", "Java 17", "JUnit Reports"],
        points: [
            "Isolated Jenkins worker node (`gradle-agent-01`) using PEM key credentials for secure SSH execution.",
            "Automated Gradle compilation with automated JUnit test report generation and declarative workspace cleanup.",
        ],
        links: {
            github: "https://github.com/9046balaji/CodeAlpha_JenkinsRemoting",
        },
        featuredInAll: true,
    },
    {
        id: "bash-scripting",
        title: "DevOps Bash Automation Suite",
        tagline: "Bash learning examples and utilities",
        category: "devops",
        badge: "Bash & Linux",
        icon: Terminal,
        description:
            "A collection of Bash learning examples and scripts for deployment, backups, logs and health checks.",
        infraTags: ["Linux Sysadmin", "Docker CLI", "Cron Automation", "Nginx Logs"],
        aiCoreTags: ["Bash 5.0", "AWK / Sed", "cURL Diagnostics"],
        points: [
            "Concurrency lock guard pattern (`script_lock.sh`) preventing race conditions and duplicate script executions.",
            "Automated deployment runner pulling Git updates, fetching latest container images, and validating live health via cURL.",
        ],
        links: {
            github: "https://github.com/9046balaji/Bash-Scripting",
        },
        featuredInAll: true,
    },

    // --- REMAINING PROJECTS (SHOWN ON EXPAND OR TAB SELECTION) ---
    {
        id: "hospital-management",
        title: "Hospital Management System",
        tagline: "Appointments and clinical resource management",
        category: "core",
        badge: "Healthcare System",
        icon: ShieldCheck,
        description:
            "An appointment management project built with Node.js, Express and PostgreSQL, with authentication and scheduling checks.",
        infraTags: ["PostgreSQL Constraints", "Rate Limiting", "Helmet.js"],
        aiCoreTags: ["Node.js", "Express", "JWT Tokens", "Role middleware"],
        points: [
            "Appointment overlap checks and a database uniqueness constraint are present; concurrent scheduling guarantees require validation.",
            "Includes JWT authentication, role middleware, Helmet and rate limiting; production security requires review.",
        ],
        links: {
            github: "https://github.com/9046balaji/Hospital-Management-System",
            demo: "/projects/hospital-management",
        },
    },
    {
        id: "docker-web-server",
        title: "Dockerized Nginx Web Server",
        tagline: "Alpine Nginx Server & CI Validation Pipeline",
        category: "devops",
        badge: "Container / Nginx",
        icon: Server,
        description:
            "A static website served by Nginx in a container, with Docker Compose configuration and a GitHub Actions workflow.",
        infraTags: ["Nginx Alpine", "Docker Compose", "GitHub Actions"],
        aiCoreTags: ["Static site", "Gzip", "Cache Headers"],
        points: [
            "Nginx configuration enables gzip and browser caching for static assets.",
            "The Docker image and Compose configuration include health checks.",
        ],
        links: {
            github: "https://github.com/9046balaji/CodeAlpha_DockerWebServer",
        },
    },
    {
        id: "student-grade-api",
        title: "Student Grade API & Gradle CI",
        tagline: "Spring Boot 3.2 Microservice with CI/CD Pipeline",
        category: "devops",
        badge: "Java & CI/CD",
        icon: Layers,
        description:
            "RESTful microservice built with Spring Boot 3.2 and Java 17, featuring automated Gradle build cycles, unit test validation, and continuous integration pipelines orchestrated via GitHub Actions.",
        infraTags: ["GitHub Actions", "Gradle Automation", "CI/CD Pipeline"],
        aiCoreTags: ["Spring Boot 3.2", "Java 17", "Spring Data JPA"],
        points: [
            "Automated Gradle build lifecycle and dependency management with automated task execution on push events.",
            "Continuous integration pipeline configured with GitHub Actions to validate builds and execute test suites.",
        ],
        links: {
            github: "https://github.com/9046balaji/CodeAlpha_StudentGradeAPI",
        },
    },
    {
        id: "ml-showcase",
        title: "ML & DL Showcase",
        tagline: "34 academic notebooks",
        category: "core",
        badge: "Machine Learning",
        icon: Binary,
        description:
            "A comprehensive research and implementation repository of 34 Jupyter notebooks covering machine learning, deep learning neural networks, computer vision, and explainable medical AI.",
        infraTags: ["Colab GPU", "Jupyter", "Model Checkpointing"],
        aiCoreTags: ["TensorFlow", "PyTorch", "OpenCV", "SHAP / Optuna"],
        points: [
            "Heart disease prediction pipeline: XGBoost + LightGBM + Optuna hyperparameter optimization + SHAP explainability.",
            "Transfer learning notebooks include ResNet50, VGG16, InceptionV3 and MobileNet examples.",
        ],
        links: {
            github: "https://github.com/9046balaji/collage-projects",
            demo: "/projects/ml-showcase",
        },
    },
    {
        id: "git-mastery",
        title: "Git Mastery & Architecture Guide",
        tagline: "Enterprise Version Control & Branching Workflows",
        category: "devops",
        badge: "Git & VCS",
        icon: GitBranch,
        description:
            "An in-depth guide and reference architecture for enterprise Git workflows, covering submodules, subtrees, automation hooks, branching strategies, stashing, and conflict resolution.",
        infraTags: ["Git Hooks", "Submodules", "Subtrees", "Automation"],
        aiCoreTags: ["Branching Architecture", "Mermaid Flows", "VCS Specs"],
        points: [
            "Architectural guides for managing multi-repo dependencies using Git Submodules and Git Subtrees.",
            "Pre-commit and post-receive automation hook specifications for linting and deployment validation.",
        ],
        links: {
            github: "https://github.com/9046balaji/Git-GitHub",
        },
    },
    {
        id: "linux-devops",
        title: "Linux Notes",
        tagline: "Linux learning repository",
        category: "devops",
        badge: "Linux Sysadmin",
        icon: Terminal,
        description:
            "A GitHub repository reserved for Linux learning notes. Its public README currently contains only a title.",
        infraTags: ["Linux"],
        aiCoreTags: ["Learning notes"],
        points: [
            "The public repository can be viewed for its current contents.",
        ],
        links: {
            github: "https://github.com/9046balaji/Linux",
        },
    },
    {
        id: "cicd-automation",
        title: "CI/CD Pipeline Automation",
        tagline: "GitHub Actions workflow examples",
        category: "devops",
        badge: "GitHub Actions",
        icon: Cloud,
        description:
            "Example GitHub Actions workflows illustrating quality checks, a build and a deployment placeholder.",
        infraTags: ["GitHub Actions", "YAML"],
        aiCoreTags: ["Build workflow", "Quality checks"],
        points: [
            "The repository includes a hello-world workflow and a build-and-deploy example.",
            "The deployment step prints a message; the example requires correction and validation before use.",
        ],
        links: {
            github: "https://github.com/9046balaji/CI-CD",
        },
    },
];

const INITIAL_DISPLAY_COUNT = 6;

const categories = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "core", label: "Core Systems & AI", count: projects.filter((p) => p.category === "core").length },
    { id: "devops", label: "DevOps & Infrastructure", count: projects.filter((p) => p.category === "devops").length },
] as const;

export default function Projects() {
    const [search, setSearch] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
    const [isExpanded, setIsExpanded] = useState<boolean>(false);
    const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});
    const toggleCardExpand = (id: string) => {
        setExpandedCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const quickSuggestions = ["Docker", "Kubernetes", "AWS", "FastAPI", "Terraform", "PostgreSQL"];
    const allProjectTerms = Array.from(
        new Set(
            projects.flatMap((p) => [p.title, ...p.infraTags, ...p.aiCoreTags])
        )
    );
    const trimmedSearch = search.trim().toLowerCase();
    const projectSuggestions = trimmedSearch
        ? allProjectTerms
              .filter((term) => term.toLowerCase().includes(trimmedSearch) && term.toLowerCase() !== trimmedSearch)
              .slice(0, 6)
        : [];

    // Filter projects according to category
    const categoryProjects = (
        activeCategory === "all"
            ? projects
            : projects.filter((project) => project.category === activeCategory)
    ).filter(project => [project.title, project.description, ...project.infraTags, ...project.aiCoreTags].join(" ").toLowerCase().includes(search.trim().toLowerCase()));

    // CSS shows three preview cards on mobile and six on desktop, with
    // identical server/client markup to prevent hydration-time layout shifts.
    const initialCount = INITIAL_DISPLAY_COUNT;
    const shouldLimit = activeCategory === "all" && !search.trim() && !isExpanded && categoryProjects.length > initialCount;
    const displayedProjects = shouldLimit
        ? categoryProjects.slice(0, initialCount)
        : categoryProjects;


    const handleCategoryChange = (cat: ProjectCategory) => {
        setActiveCategory(cat);
        setIsExpanded(false);
    };

    return (
        <section id="projects" className="py-14 md:py-16 px-4 bg-section-alt relative overflow-hidden">
            {/* Background glowing gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/4 top-1/6 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,transparent_70%)]" />
                <div className="absolute right-1/4 bottom-1/6 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
            </div>

            <div className="max-w-6xl mx-auto relative">
                {/* Header */}
                <div className="text-center mb-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-1 text-xs uppercase tracking-[0.24em] text-text-tertiary backdrop-blur-md mb-2.5">
                        <Sparkles className="h-3.5 w-3.5 text-secondary" />
                        Selected engineering projects
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-2 text-text-primary">
                        DevOps, Cloud &amp; AI Systems
                    </h2>
                    <p className="text-text-tertiary max-w-2xl mx-auto text-sm md:text-base">
                        Explore my projects in automated delivery, cloud infrastructure and applied AI.
                    </p>
                </div>

                {/* Search with Live Suggestions & Quick Chips */}
                <div className="max-w-xl mx-auto mb-4 relative z-20">
                    <label htmlFor="project-search" className="sr-only">Search projects</label>
                    <div className="relative group">
                        <Search className="w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                        <input
                            id="project-search"
                            type="text"
                            role="searchbox"
                            maxLength={120}
                            value={search}
                            onFocus={() => setSearchOpen(true)}
                            onBlur={() => setSearchOpen(false)}
                            onKeyDown={(e) => { if (e.key === "Escape") setSearchOpen(false); }}
                            onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }}
                            placeholder="Search by project or technology (e.g. Docker, FastAPI)..."
                            className="w-full rounded-xl border border-border bg-card-bg pl-11 pr-10 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary shadow-sm transition-all duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => { setSearch(""); setSearchOpen(false); }}
                                aria-label="Clear project search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-card-bg-hover transition-colors cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                        {searchOpen && projectSuggestions.length > 0 && (
                            <ul
                                role="listbox"
                                aria-label="Project search suggestions"
                                className="animate-dropdown-in absolute left-0 right-0 mt-1.5 rounded-xl border border-border bg-surface shadow-xl overflow-hidden py-1 z-30"
                            >
                                {projectSuggestions.map((term) => (
                                    <li key={term}>
                                        <button
                                            type="button"
                                            onMouseDown={(e) => e.preventDefault()}
                                            onClick={() => { setSearch(term); setSearchOpen(false); }}
                                            className="w-full px-3.5 py-2 text-left text-xs sm:text-sm text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors flex items-center gap-2 cursor-pointer"
                                        >
                                            <Search className="w-3.5 h-3.5 text-text-tertiary shrink-0" aria-hidden="true" />
                                            <span className="truncate">{term}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5">
                        <span className="text-[11px] font-mono text-text-tertiary mr-0.5">Try:</span>
                        {quickSuggestions.map((chip) => {
                            const selected = trimmedSearch === chip.toLowerCase();
                            return (
                                <button
                                    key={chip}
                                    type="button"
                                    onClick={() => setSearch(selected ? "" : chip)}
                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border transition-all duration-200 cursor-pointer active:scale-95 ${
                                        selected
                                            ? "bg-primary/15 border-primary/40 text-primary font-semibold"
                                            : "bg-card-bg border-border text-text-tertiary hover:text-primary hover:border-primary/40 hover:-translate-y-0.5"
                                    }`}
                                >
                                    {chip}
                                </button>
                            );
                        })}
                        {trimmedSearch && (
                            <span role="status" className="text-[11px] font-mono text-primary ml-1">
                                {categoryProjects.length} {categoryProjects.length === 1 ? "match" : "matches"}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex items-center justify-start sm:justify-center gap-2 mb-6 md:mb-7 overflow-x-auto no-scrollbar py-1 px-1 -mx-2 px-2 sm:mx-0 sm:px-0">
                    {categories.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                aria-pressed={activeCategory === cat.id}
                                onClick={() => handleCategoryChange(cat.id as ProjectCategory)}
                                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                                    isActive
                                        ? "bg-primary text-white shadow-lg shadow-primary/30 border border-primary"
                                        : "text-text-secondary hover:text-text-primary bg-card-bg border border-border hover:border-primary/40"
                                }`}
                            >
                                <span>{cat.label}</span>
                                <span
                                    className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                                        isActive
                                            ? "bg-white/10 text-white"
                                            : "bg-card-bg-hover text-text-muted"
                                    }`}
                                >
                                    {cat.count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Projects Grid */}
                <div
                    data-project-preview={shouldLimit}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                        {displayedProjects.map((project, index) => {
                            const IconComponent = project.icon;
                            return (
                                <div
                                    key={`${activeCategory}-${trimmedSearch ? "q" : "all"}-${project.id}`}
                                    style={{ animationDelay: `${Math.min(index, 5) * 35}ms` }}
                                    className="animate-card-enter bg-card-bg border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group flex flex-col p-4 sm:p-5 h-full hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 backdrop-blur-md"
                                >
                                    {/* Top Badge */}
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
                                            <IconComponent className="w-3.5 h-3.5" />
                                            {project.badge}
                                        </span>
                                    </div>

                                    {/* Title & Tagline */}
                                    <h3 className="text-base sm:text-lg font-bold mb-1 group-hover:text-primary transition-colors text-text-primary leading-snug">
                                        {project.title}
                                    </h3>
                                    <p className="text-[11px] text-secondary font-mono mb-2.5">
                                        {project.tagline}
                                    </p>

                                    {/* Description & Key Points (compact, natural flow — no empty void) */}
                                    <div className="space-y-2">
                                        <p className="text-text-secondary text-xs leading-relaxed line-clamp-2 sm:line-clamp-3">
                                            {project.description}
                                        </p>
                                        <ul id={`project-points-${project.id}`} data-project-expanded={!!expandedCardIds[project.id]} className="space-y-1.5 text-[11px] text-text-muted">
                                            {project.points.map((point, i) => (
                                                <li key={i} className="flex items-start gap-1.5 leading-snug">
                                                    <span className="text-primary shrink-0 font-bold">›</span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        {project.points.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => toggleCardExpand(project.id)}
                                                aria-expanded={!!expandedCardIds[project.id]}
                                                aria-controls={`project-points-${project.id}`}
                                                className="md:hidden text-[10px] font-mono text-primary hover:underline flex items-center gap-1 pt-0.5 cursor-pointer"
                                            >
                                                <span>
                                                    {expandedCardIds[project.id]
                                                        ? "Hide Architecture Specs"
                                                        : "View Architecture Specs"}
                                                </span>
                                                <ChevronDown
                                                    className={`w-3 h-3 transition-transform duration-200 ${
                                                        expandedCardIds[project.id] ? "rotate-180" : ""
                                                    }`}
                                                />
                                            </button>
                                        )}
                                    </div>

                                    {/* Aligned Infra & AI/Core Tag Grid (sits directly under bullets) */}
                                    <div className="mt-3.5 pt-3 border-t border-border/40 grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-2 gap-y-2 items-start">
                                        <span className="text-[9.5px] uppercase font-mono font-semibold tracking-wider text-text-muted pt-1">
                                            Infra
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 min-w-0">
                                            {project.infraTags.map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-[10px] px-2 py-0.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-md border border-blue-500/20 font-mono leading-tight"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <span className="text-[9.5px] uppercase font-mono font-semibold tracking-wider text-text-muted pt-1">
                                            AI/Core
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 min-w-0">
                                            {project.aiCoreTags.map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-[10px] px-2 py-0.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-md border border-purple-500/20 font-mono leading-tight"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Symmetrical Bottom Action Bar */}
                                    <div className="mt-auto pt-3.5">
                                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border/40 min-h-[34px]">
                                            {project.links.github ? (
                                                <a
                                                    href={project.links.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-primary transition-colors py-1 px-2 -ml-2 rounded-md hover:bg-card-bg-hover"
                                                >
                                                    <Github className="w-3.5 h-3.5" /> View Code
                                                </a>
                                            ) : (
                                                <span className="text-[11px] font-mono text-text-muted">
                                                    {project.links.demo ? "Private repository" : "Active work in progress"}
                                                </span>
                                            )}
                                            {project.links.demo && (
                                                <Link
                                                    href={project.links.demo}
                                                    prefetch={false}
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-white transition-all py-1 px-2.5 rounded-md bg-primary/10 hover:bg-primary border border-primary/20 ml-auto"
                                                >
                                                    Case Study <ExternalLink className="w-3 h-3" />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>

                {categoryProjects.length === 0 && <p role="status" className="text-center text-text-secondary py-6">No projects match your search. Try another term or category.</p>}
                {/* Show More / Show Less Button */}
                {categoryProjects.length > initialCount && activeCategory === "all" && !search.trim() && (
                    <div className="mt-10 text-center">
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 bg-card-bg border border-border hover:border-primary text-text-primary hover:text-primary shadow-lg hover:shadow-primary/15 cursor-pointer backdrop-blur-md group"
                        >
                            <span>
                                {isExpanded
                                    ? "Show Less Projects"
                                    : `Explore All ${categoryProjects.length} Projects`}
                            </span>
                            {isExpanded ? (
                                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                            ) : (
                                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                            )}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
