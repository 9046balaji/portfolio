"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  LayoutDashboard,
  Lock,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Workflow,
  AlertCircle,
  Boxes,
  RefreshCw,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type TabId = "overview" | "architecture" | "engine" | "security" | "validation";

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "architecture", label: "Architecture", icon: Server },
  { id: "engine", label: "Scheduling Engine", icon: Cpu },
  { id: "security", label: "Multi-Tenancy & Security", icon: Shield },
  { id: "validation", label: "Validation & Scope", icon: FileCheck2 },
];

const keyStats = [
  { value: "CP-SAT", label: "OR-Tools Solver", icon: Cpu },
  { value: "Full-Stack", label: "Next.js + FastAPI", icon: LayoutDashboard },
  { value: "Async Jobs", label: "Celery + Redis", icon: Workflow },
  { value: "Scoped RLS", label: "PostgreSQL Multi-Tenant", icon: Lock },
];

const techStack: Record<string, string[]> = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Drag-and-Drop Swaps"],
  backend: ["FastAPI", "Python", "Pydantic", "Institution Context", "REST API"],
  scheduling: ["OR-Tools CP-SAT", "Celery Workers", "Redis Broker", "Incremental Validator"],
  data: ["PostgreSQL", "Row-Level Security", "SQL Migrations", "Schedule Versioning"],
};

const capabilities = [
  {
    icon: CalendarDays,
    title: "Academic Master Data",
    badge: "Inputs",
    detail:
      "Models and workflows for faculty, rooms, subjects, student sections, lab requirements and configurable calendar periods.",
  },
  {
    icon: Cpu,
    title: "Constraint Solving",
    badge: "OR-Tools CP-SAT",
    detail:
      "Dedicated CP-SAT scheduling code that encodes institution-specific rules, hard conflict checks and diagnostic solver paths.",
  },
  {
    icon: RefreshCw,
    title: "Incremental Swap Validation",
    badge: "Live Edits",
    detail:
      "An indexed validation layer checks proposed timetable edits—including drag-and-drop swaps—without re-running the full solver.",
  },
  {
    icon: Workflow,
    title: "Background Job Pipeline",
    badge: "Celery + Redis",
    detail:
      "Task definitions and Redis broker/backend configuration keep long-running solver and reporting workflows off the request path.",
  },
];

const architectureStages = [
  {
    step: "01",
    title: "Next.js UI",
    subtitle: "Academic setup & swaps",
    icon: CalendarDays,
    detail: "Master data forms, calendar grid configuration and interactive timetable editing workflows.",
  },
  {
    step: "02",
    title: "FastAPI API",
    subtitle: "Auth & routing layer",
    icon: Server,
    detail: "Authenticated endpoints that attach request-local institution context before touching services.",
  },
  {
    step: "03",
    title: "Redis Broker",
    subtitle: "Task coordination",
    icon: Boxes,
    detail: "Queues solving and reporting jobs and stores backend task state between API and workers.",
  },
  {
    step: "04",
    title: "Celery + CP-SAT",
    subtitle: "Constraint solver",
    icon: Cpu,
    detail: "Builds and solves scheduling models with diagnostic feedback and optional warm-start hints.",
  },
  {
    step: "05",
    title: "PostgreSQL RLS",
    subtitle: "Versioned storage",
    icon: Database,
    detail: "Persists academic entities, draft/versioned schedules and institution-scoped RLS migrations.",
  },
];

function OverviewTab() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-border bg-card-bg p-5 sm:p-7 space-y-4">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <CalendarDays className="w-6 h-6 text-primary shrink-0" />
          The Scheduling Problem
        </h2>
        <p className="text-text-secondary leading-relaxed text-sm sm:text-base max-w-3xl">
          An academic timetable has to reconcile teaching demand, staff availability, room capacity,
          lab durations and institutional policies at the same time. Producing a candidate schedule is
          only the first step: manual edits must be validated immediately, draft versions need to be
          retained safely, and final publication requires its own institutional acceptance checks.
        </p>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            <strong className="text-text-primary">Source-based case study:</strong> This page documents
            the implemented architecture and validation boundaries. Institutional acceptance and live
            multi-tenant deployment verification remain in progress.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-secondary shrink-0" />
          Core Capabilities
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {capabilities.map(({ icon: Icon, title, badge, detail }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card-bg p-5 space-y-3 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-card-bg-hover border border-border text-text-tertiary">
                  {badge}
                </span>
              </div>
              <h3 className="font-bold text-text-primary text-base">{title}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <Terminal className="w-6 h-6 text-primary shrink-0" />
          Tech Stack
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category} className="rounded-2xl border border-border bg-card-bg p-4 sm:p-5 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-card-bg-hover border border-border text-text-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ArchitectureTab() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-border bg-card-bg p-5 sm:p-7 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5 mb-2">
            <Server className="w-6 h-6 text-secondary shrink-0" />
            Source-Level Architecture Flow
          </h2>
          <p className="text-sm text-text-secondary max-w-3xl">
            How requests, scheduling jobs and validation flow across components defined in the repository.
          </p>
        </div>

        <figure className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            {architectureStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={stage.step} className="relative flex flex-col">
                  <div className="h-full rounded-2xl border border-border bg-section-alt p-4 space-y-2.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                        {stage.step}
                      </span>
                      <Icon className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-text-primary">{stage.title}</h3>
                      <p className="text-[11px] font-mono text-text-tertiary">{stage.subtitle}</p>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{stage.detail}</p>
                  </div>
                  {idx < architectureStages.length - 1 && (
                    <div className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-card-bg border border-border items-center justify-center text-primary">
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <figcaption className="text-xs leading-relaxed text-text-tertiary max-w-3xl">
            Diagram derived from source code and configuration. The FastAPI layer coordinates data access,
            background jobs, constraint solving and validation; this diagram does not certify that every
            service is active in a specific hosted deployment.
          </figcaption>
        </figure>
      </section>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card-bg p-5 space-y-3">
          <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-primary shrink-0" />
            Separation of Concerns
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Solver construction is deliberately decoupled from incremental validation and persistence.
            Draft edits never mutate accepted schedules implicitly, and reporting/solver workloads are
            modeled as asynchronous Celery tasks backed by Redis.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card-bg p-5 space-y-3">
          <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
            <Clock className="w-4 h-4 text-secondary shrink-0" />
            Versioning &amp; Draft Lifecycle
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Schedule versions are persisted in PostgreSQL so candidate drafts, iterative changes and
            review copies remain distinct from any future published timetable approved by an institution.
          </p>
        </div>
      </div>
    </div>
  );
}

function EngineTab() {
  const engineBlocks = [
    {
      title: "CP-SAT Constraint Model",
      tag: "OR-Tools",
      points: [
        "Encodes faculty, room, subject, student section and calendar period variables.",
        "Applies institution-specific hard conflict rules alongside scheduling preferences.",
        "Includes diagnostic paths when a configuration is infeasible or tightly constrained.",
      ],
    },
    {
      title: "Incremental Validation Layer",
      tag: "Indexed Checks",
      points: [
        "Validates proposed manual edits—including drag-and-drop swaps—without full re-solving.",
        "Uses indexed lookups to surface clashes across staff, rooms and sections.",
        "Keeps solver correctness separate from UI state transitions.",
      ],
    },
    {
      title: "Warm-Start Hint Support",
      tag: "Optional Path",
      points: [
        "Optional warm-start pathways supply candidate hints to the CP-SAT solver.",
        "Constraint solving and validation remain solely responsible for schedule correctness.",
        "No measured model-quality gain or trained-GNN capability is claimed here.",
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card-bg p-5 sm:p-7 space-y-3">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <Cpu className="w-6 h-6 text-primary shrink-0" />
          Scheduling &amp; Validation Engine
        </h2>
        <p className="text-sm sm:text-base text-text-secondary max-w-3xl leading-relaxed">
          Generation and interactive editing share explicit constraint boundaries so proposed changes
          can be inspected deterministically rather than relying on opaque heuristics.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {engineBlocks.map((block) => (
          <div key={block.title} className="rounded-2xl border border-border bg-card-bg p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-text-primary">{block.title}</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 shrink-0">
                {block.tag}
              </span>
            </div>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              {block.points.map((point) => (
                <li key={point} className="flex items-start gap-2 leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card-bg p-5 sm:p-7 space-y-4">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
          Institution Boundaries &amp; Multi-Tenancy
        </h2>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl">
          The backend combines application-layer context with database-level Row-Level Security
          migrations designed to keep academic records scoped to their owning institution.
        </p>
        <div className="grid md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-border bg-section-alt p-4 space-y-2">
            <h3 className="text-sm font-bold text-text-primary">Request &amp; Task Context</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Request-local and Celery task-local institution context propagates tenant scope into
              service and database calls.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-section-alt p-4 space-y-2">
            <h3 className="text-sm font-bold text-text-primary">PostgreSQL RLS</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              SQL migrations define row-level security predicates scoped by institution across
              multi-tenant entities.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-section-alt p-4 space-y-2">
            <h3 className="text-sm font-bold text-text-primary">Tenant-Isolation Tests</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Source repository includes tenant-isolation test suites. Live database roles and
              applied policies still require deployment-time verification.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-start gap-3">
        <Lock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-text-primary">Verification Boundary</h3>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Presence of RLS migrations and test sources does not by itself verify a live database role
            configuration. Multi-institution acceptance and applied production policies require separate
            environment-level verification.
          </p>
        </div>
      </div>
    </div>
  );
}

function ValidationTab() {
  const inSource = [
    "Solver construction cleanly separated from incremental validation.",
    "Unit, integration and tenant-isolation test sources present in the repository.",
    "PostgreSQL RLS migration definitions for institution-scoped tables.",
    "Celery task definitions and Redis broker/backend configuration.",
  ];

  const remaining = [
    "Rerunning the timetable application's full test and production acceptance suites outside this portfolio review.",
    "Finalizing calendar geometry, lab duration and institutional policy portability review.",
    "Confirming live database roles, applied RLS policies and multi-institution isolation on the target host.",
    "Distinguishing generated/persisted drafts from formally published, institutionally accepted timetables.",
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card-bg p-5 sm:p-7 space-y-3">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2.5">
          <FileCheck2 className="w-6 h-6 text-primary shrink-0" />
          Validation &amp; Release Scope
        </h2>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl">
          This portfolio review inspected the application structure and source modules without
          claiming unverified production benchmarks or institutional sign-off.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-500/25 bg-card-bg p-5 space-y-3">
          <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" aria-hidden="true" />
            Implemented in Source
          </h3>
          <ul className="space-y-2.5 text-sm text-text-secondary">
            {inSource.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-snug">
                <span className="text-emerald-500 font-bold shrink-0">›</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-primary/25 bg-card-bg p-5 space-y-3">
          <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            Remaining Acceptance Work
          </h3>
          <ul className="space-y-2.5 text-sm text-text-secondary">
            {remaining.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-snug">
                <span className="text-primary font-bold shrink-0">›</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-text-secondary">
        <strong className="text-text-primary">Current status:</strong> Active engineering project with
        release and institutional acceptance work remaining. Repository visibility is currently private.
      </div>
    </div>
  );
}

export default function SmartTimetableContent() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-20">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-secondary/5 to-transparent pointer-events-none" />
          <div className="max-w-6xl mx-auto relative z-10">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-text-tertiary hover:text-text-primary mb-8 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>

            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-mono font-medium text-primary">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Active Engineering Project · Institutional Acceptance In Progress
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                  <CalendarDays className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-secondary via-primary to-accent-violet bg-clip-text text-transparent tracking-tight">
                    Smart Timetable Management System
                  </h1>
                  <p className="text-base sm:text-lg text-secondary font-mono mt-2">
                    Academic Scheduling, OR-Tools CP-SAT Solving &amp; Multi-Tenant Validation
                  </p>
                </div>
              </div>

              <p className="max-w-3xl text-sm sm:text-base text-text-secondary leading-relaxed">
                My primary scheduling project bringing together academic master data management,
                a Next.js web interface, FastAPI services, Celery/Redis background jobs and
                OR-Tools constraint solving with explicit validation boundaries.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-2">
                {keyStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-card-bg border border-border rounded-xl p-4 text-center hover:border-primary/40 transition-colors"
                    >
                      <Icon className="w-6 h-6 text-primary mx-auto mb-2" aria-hidden="true" />
                      <div className="text-lg sm:text-xl font-bold text-text-primary">{stat.value}</div>
                      <div className="text-xs text-text-tertiary mt-0.5">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card-bg text-xs sm:text-sm font-mono text-text-secondary">
                  <Lock className="w-4 h-4 text-primary" aria-hidden="true" />
                  Private repository · Source-based case study
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Tabs Section */}
        <section className="py-2 px-4 border-b border-border lg:sticky lg:top-16 bg-background/90 backdrop-blur-md z-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    data-project-selector={tab.id}
                    aria-controls="smart-timetable-content"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "bg-primary text-white shadow-sm"
                        : "bg-card-bg text-text-tertiary hover:text-text-primary hover:bg-card-bg-hover border border-border"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-10 sm:py-12 px-4">
          <div
            id="smart-timetable-content"
            data-project-panel={activeTab}
            className="max-w-6xl mx-auto opacity-100 transition-opacity duration-200"
          >
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "architecture" && <ArchitectureTab />}
            {activeTab === "engine" && <EngineTab />}
            {activeTab === "security" && <SecurityTab />}
            {activeTab === "validation" && <ValidationTab />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
