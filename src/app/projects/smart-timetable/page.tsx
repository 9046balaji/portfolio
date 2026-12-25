import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Database, Server, Workflow } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const url="https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/smart-timetable";
const description="Academic scheduling with Next.js, FastAPI, PostgreSQL, Celery, Redis and OR-Tools CP-SAT. A source-based case study with explicit validation and release boundaries.";
export const metadata: Metadata = {
  title:"Smart Timetable Management System",
  description,
  alternates:{canonical:url},
  openGraph:{title:"Smart Timetable Management System",description,url,type:"website",images:[{url:"/assets/profile.jpg",alt:"Konda Balaji Rao"}]},
};

const components=[
  {icon:CalendarDays,title:"Next.js interface",detail:"Academic master data, calendar configuration and timetable workflows."},
  {icon:Server,title:"FastAPI application",detail:"Application routes, authenticated institution context and scheduling services."},
  {icon:Workflow,title:"Celery, Redis and CP-SAT",detail:"Background task definitions, coordination and OR-Tools constraint solving."},
  {icon:Database,title:"PostgreSQL persistence",detail:"Schedule versions, academic entities and institution-scoped policy migrations."},
];
const capabilities=[
  ["Academic inputs","Models and workflows for faculty, rooms, subjects, sections and calendar periods."],
  ["Constraint solving","OR-Tools CP-SAT scheduling code with institution-specific constraints and diagnostic paths."],
  ["Incremental checks","An indexed validation layer for proposed timetable changes, including drag-and-drop swaps."],
  ["Background work","Celery task definitions and Redis broker/backend configuration for solver and reporting jobs."],
];

export default function SmartTimetable() {
  return <main className="min-h-screen bg-background text-foreground">
    <Navbar />
    <article className="mx-auto max-w-6xl px-4 pt-28 pb-16 md:pt-32 space-y-12">
      <header className="space-y-5">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary"><ArrowLeft className="h-4 w-4" />Back to Projects</Link>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-text-primary">Smart Timetable Management System</h1>
        <p className="max-w-3xl text-base md:text-lg leading-relaxed text-text-secondary">Academic scheduling, constraint solving and timetable validation.</p>
        <p className="max-w-3xl text-sm leading-relaxed text-text-tertiary">My main scheduling project brings together academic data management, a web interface, background jobs and a constraint solver. This case study describes the current implementation; institutional acceptance remains in progress.</p>
        <nav aria-label="Case study sections" className="flex flex-wrap gap-3 border-b border-border pb-4 text-sm">
          <a href="#overview" className="rounded-lg border border-border px-3 py-2 hover:text-primary">Overview</a>
          <a href="#architecture" className="rounded-lg border border-border px-3 py-2 hover:text-primary">Architecture</a>
          <a href="#validation" className="rounded-lg border border-border px-3 py-2 hover:text-primary">Validation and scope</a>
        </nav>
      </header>

      <section id="overview" className="space-y-5">
        <h2 className="text-2xl font-bold text-text-primary">The scheduling problem</h2>
        <p className="max-w-3xl text-sm md:text-base leading-relaxed text-text-secondary">A timetable has to reconcile teaching demand, staff availability, rooms and institutional rules. Producing a candidate schedule is only one step: changes need validation, versions need to be retained, and publication needs its own acceptance checks.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {capabilities.map(([title,detail])=><div key={title} className="rounded-2xl border border-border bg-card-bg p-5 space-y-2"><h3 className="font-semibold text-text-primary">{title}</h3><p className="text-sm leading-relaxed text-text-secondary">{detail}</p></div>)}
        </div>
      </section>

      <section id="architecture" className="space-y-5">
        <h2 className="text-2xl font-bold text-text-primary">Source-level architecture</h2>
        <figure className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {components.map(({icon:Icon,title,detail})=><div key={title} className="rounded-2xl border border-border bg-card-bg p-5 space-y-3"><Icon aria-hidden="true" className="h-5 w-5 text-primary" /><h3 className="font-semibold text-text-primary">{title}</h3><p className="text-sm leading-relaxed text-text-secondary">{detail}</p></div>)}
          </div>
          <figcaption className="max-w-3xl text-xs leading-relaxed text-text-tertiary">Diagram drawn from source and configuration. The API coordinates data access, jobs, solving and validation; this does not establish that every component is running in a particular deployment.</figcaption>
        </figure>
        <div className="rounded-2xl border border-border p-5 space-y-3">
          <h3 className="font-semibold text-text-primary">Institution boundaries</h3>
          <p className="max-w-3xl text-sm leading-relaxed text-text-secondary">The backend includes request/task-local institution context and PostgreSQL row-level security migrations with institution predicates. Tenant-isolation test sources are present. Live database roles, applied policies and complete multi-institution acceptance require separate verification.</p>
        </div>
      </section>

      <section id="validation" className="space-y-5">
        <h2 className="text-2xl font-bold text-text-primary">Validation and release scope</h2>
        <div className="space-y-4 max-w-3xl text-sm md:text-base leading-relaxed text-text-secondary">
          <p>The source separates solver construction from validation and contains unit, integration and tenant-isolation tests. This portfolio review inspected those components; it did not rerun the timetable application’s full test or production acceptance suites.</p>
          <p>Calendar geometry, lab durations and institutional policy assumptions are still part of portability review. A generated or persisted draft is not evidence of a published, institutionally accepted timetable.</p>
          <p>Optional warm-start paths provide hints to the solver. Constraint solving and validation remain responsible for schedule correctness; no measured model-quality gain or trained-GNN capability is claimed here.</p>
        </div>
        <p className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-text-secondary">Current status: active engineering project with release and institutional acceptance work remaining.</p>
      </section>
    </article>
    <Footer />
  </main>;
}
