"use client";

import { useDialogFocus } from "./useDialogFocus";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Award,
  Calendar,
  X,
  Trophy,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Cloud,
  Cpu,
  GraduationCap,
  Search
} from "lucide-react";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = "all" | "cloud" | "ai" | "hackathons" | "academic";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Category;
  credentialId?: string;
  badgeText: string;
  score?: string;
  grade?: string;
  featured?: boolean;
  image: string;
  description: string;
  skills: string[];
  verificationUrl?: string;
  gallery?: { image: string; label: string }[];
}

// ─── Verified Credentials & Honors Dataset ────────────────────────────────────

const certifications: Certificate[] = [
  // ─── PREMIER CLOUD & DEVOPS CREDENTIALS ───────────────────────────
  {
    id: "hackerrank-orchestrate-december-2026",
    title: "HackerRank Orchestrate — December 2026",
    issuer: "HackerRank",
    date: "December 2026",
    category: "hackathons",
    badgeText: "Rank #88 of 4,459",
    score: "Final rank: 88 / 4,459",
    featured: true,
    image: "/certificates/hackerrank-orchestrate-2026-12-certificate.png",
    description: "Certificate of achievement records participation in the December 2026 Orchestrate edition, building and deploying an AI agent, with a final rank of 88 out of 4,459. Supporting images show HackerRank’s separate 2026 recap.",
    skills: ["AI agents", "Hackathon", "AI-assisted development"],
    gallery: [
      { image: "/certificates/hackerrank-2026-building-hours.png", label: "2026 recap: 70.73 hours building agents" },
      { image: "/certificates/hackerrank-2026-ai-tools.png", label: "2026 recap: Antigravity, Copilot, Kiro and Codex" },
      { image: "/certificates/hackerrank-2026-best-finish.png", label: "2026 recap: best finish #88 in December" },
      { image: "/certificates/hackerrank-2026-summary.png", label: "2026 recap: 4 of 6 editions, 70.73 building hours, 17.68 hours to submit and 4 AI tools" },
    ],
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "June 2026",
    category: "cloud",
    credentialId: "4c6743076c134cbabbe0ec9c90b7e628",
    badgeText: "AWS certification",
    score: "Issued June 2026 · expires June 2029",
    featured: true,
    image: "/certificates/AWS Certified Cloud Practitioner certificate_page-0001.webp",
    description: "AWS Cloud Practitioner certificate issued June 26, 2026.",
    skills: ["AWS", "Cloud computing"],
    verificationUrl: "https://aws.amazon.com/verification"
  },
  {
    id: "iit-cloud-computing",
    title: "Cloud Computing — NPTEL Elite",
    issuer: "IIT Kharagpur / NPTEL (SWAYAM)",
    date: "Jan–Apr 2026",
    category: "cloud",
    credentialId: "NPTEL26CS55S1350802130",
    badgeText: "NPTEL Elite",
    score: "Consolidated score: 79%",
    featured: true,
    image: "/certificates/Cloud_page-0001.webp",
    description: "Completed the 12-week NPTEL Cloud Computing course with an Elite certificate.",
    skills: ["Cloud computing"]
  },
  {
    id: "pwc-advisory-launchpad",
    title: "PwC Advisory Launchpad",
    issuer: "PwC AC India",
    date: "August 2026",
    category: "cloud",
    badgeText: "Certificate of participation",
    score: "Program completed",
    featured: true,
    image: "/certificates/PWC_Lanchpad_page-0001.webp",
    description: "Certificate of participation for completing the Advisory Launchpad Program.",
    skills: ["Advisory"]
  },

  // ─── AI & MACHINE LEARNING CREDENTIALS ────────────────────────────
  {
    id: "generative-ai",
    title: "Generative AI by Google Cloud",
    issuer: "L4G / Google Skills",
    date: "January 2026",
    category: "ai",
    badgeText: "Course completion",
    score: "45-hour course · 22 skill badges",
    featured: true,
    image: "/certificates/generative_ai_certificate.webp",
    description: "Certificate records completion of a Generative AI course and Google Skills pathways.",
    skills: ["Generative AI", "Google Cloud"]
  },
  {
    id: "agentic-ai-hackathon-individual",
    title: "Agentic AI Hackathon — 7th Place",
    issuer: "ACSE · Vignan’s Foundation",
    date: "April 2026",
    category: "hackathons",
    badgeText: "7th place",
    score: "Certificate of appreciation",
    featured: true,
    image: "/certificates/agentic ai hackthon.webp",
    description: "The certificate records seventh place in the 2026 Agentic AI Hackathon.",
    skills: ["Agentic AI", "Hackathon"]
  },
  {
    id: "cambridge-english-pet",
    title: "Cambridge English (PET) — CEFR B1",
    issuer: "Cambridge Assessment English",
    date: "May 2024",
    category: "academic",
    badgeText: "CEFR B1",
    score: "Overall Score: 141 (Grade C — CEFR B1)",
    grade: "Writing: 148 · Speaking: 147 · Reading: 137 · Listening: 132",
    featured: true,
    image: "/certificates/pet_exam.webp",
    description: "Preliminary English Test certificate with an overall score of 141 and Grade C.",
    skills: ["English communication"]
  },

  // ─── ADDITIONAL CREDENTIALS & HACKATHON AWARDS ─────────────────────
  {
    id: "agentic-ai-hackathon-team",
    title: "Agentic AI Hackathon — Team Photo",
    issuer: "ACSE · Vignan’s Foundation",
    date: "April 2026",
    category: "hackathons",
    badgeText: "Event photograph",
    score: "Team photograph",
    image: "/certificates/agentic ai hackthon team.webp",
    description: "Photograph from the 2026 Agentic AI Hackathon.",
    skills: ["Agentic AI", "Teamwork"]
  },
  {
    id: "ml-neurothon",
    title: "ML Neurothon Challenge",
    issuer: "Department of IT · Vignan’s Foundation",
    date: "March 2026",
    category: "hackathons",
    badgeText: "Participation",
    score: "Certificate of participation",
    image: "/certificates/Ml-neurothon.webp",
    description: "Participated in MLNeurothon 2K26, a two-day coding competition.",
    skills: ["Machine learning", "Coding"]
  },
  {
    id: "hackerrank-hackathon",
    title: "HackerRank Orchestrate — Certificate",
    issuer: "HackerRank",
    date: "May 2026",
    category: "hackathons",
    badgeText: "325th place",
    score: "Certificate of excellence",
    image: "/certificates/Hackerrank-Hackthon.webp",
    description: "Certificate records 325th place in HackerRank Orchestrate May 2026 for building and submitting an AI agent.",
    skills: ["AI agents", "Hackathon"]
  },
  {
    id: "hackerrank-leaderboard",
    title: "HackerRank Orchestrate — Leaderboard",
    issuer: "HackerRank",
    date: "May 2026",
    category: "hackathons",
    badgeText: "Leaderboard snapshot",
    score: "325th of 1,349",
    image: "/certificates/hacker rank leaderboard.webp",
    description: "Leaderboard screenshot for the May 2026 HackerRank Orchestrate competition.",
    skills: ["AI agents", "Hackathon"]
  },
  {
    id: "full-stack-hackathon-individual",
    title: "Full Stack Hackathon — Consolation",
    issuer: "Dept. of ACSE · VFSTR",
    date: "Date not shown",
    category: "hackathons",
    badgeText: "Consolation position",
    score: "Certificate of appreciation",
    image: "/certificates/hackton.webp",
    description: "The certificate records a consolation position in the Full Stack Development Hackathon.",
    skills: ["Full-stack development", "Hackathon"]
  },
  {
    id: "full-stack-hackathon-team",
    title: "Full Stack Hackathon — Team Photo",
    issuer: "Dept. of ACSE · VFSTR",
    date: "Date not shown",
    category: "hackathons",
    badgeText: "Event photograph",
    score: "Team photograph",
    image: "/certificates/hackton_team.webp",
    description: "Photograph accompanying the Full Stack Development Hackathon certificate.",
    skills: ["Full-stack development", "Teamwork"]
  },
  {
    id: "nptel-ebusiness",
    title: "E-Business",
    issuer: "IIT Kharagpur / NPTEL (SWAYAM)",
    date: "Jul–Oct 2025",
    category: "academic",
    badgeText: "Course completion",
    score: "Consolidated score: 57%",
    image: "/certificates/E-Business.webp",
    description: "Completed the 12-week NPTEL E-Business course.",
    skills: ["E-business"]
  },
  {
    id: "nptel-principles-of-management",
    title: "Principles of Management",
    issuer: "IIT Roorkee / NPTEL (SWAYAM)",
    date: "Jan–Apr 2026",
    category: "academic",
    badgeText: "NPTEL Elite",
    score: "Consolidated score: 78%",
    image: "/certificates/Principles of Management_page-0001.webp",
    description: "Completed the 12-week NPTEL Principles of Management course with an Elite certificate.",
    skills: ["Management"]
  },
  {
    id: "nptel-organisational-behaviour",
    title: "Organizational Behaviour",
    issuer: "IIT Hyderabad / NPTEL (SWAYAM)",
    date: "Jul–Oct 2025",
    category: "academic",
    badgeText: "NPTEL Elite",
    score: "Consolidated score: 66%",
    image: "/certificates/Organizational Behaviour.webp",
    description: "Completed the 12-week NPTEL Organizational Behaviour course with an Elite certificate.",
    skills: ["Organizational behaviour"]
  },
  {
    id: "ueac-volunteering",
    title: "UEAC Volunteering",
    issuer: "Vignan’s Foundation (UEAC)",
    date: "2024–2025",
    category: "academic",
    badgeText: "Volunteer appreciation",
    score: "30 hours of participation",
    image: "/certificates/ueac.webp",
    description: "Certificate of appreciation for 30 hours of participation as a UEAC volunteer.",
    skills: ["Volunteering"]
  }
];

const CATEGORIES: { id: Category; label: string; icon: typeof Award }[] = [
  { id: "all", label: "All Credentials", icon: Award },
  { id: "cloud", label: "Cloud & DevOps", icon: Cloud },
  { id: "ai", label: "AI & Machine Learning", icon: Cpu },
  { id: "hackathons", label: "Hackathons & Coding", icon: Trophy },
  { id: "academic", label: "Academic & Honors", icon: GraduationCap }
];

// ─── 3D Tilt Card Component ───────────────────────────────────────────────────

function CredentialCard({
  cert,
  onClick,
}: {
  cert: Certificate;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Gentle 3D tilt (max 8 degrees)
    const rotX = ((y - centerY) / centerY) * -6;
    const rotY = ((x - centerX) / centerX) * 6;

    setRotateX(rotX);
    setRotateY(rotY);
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      role="button"
      aria-haspopup="dialog"
      tabIndex={0}
      onKeyDown={event => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          onClick();
        }
      }}
      onClick={onClick}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      className="group cursor-pointer relative rounded-2xl transition-shadow duration-300"
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.02 : 1})`,
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative flex flex-col justify-between h-full rounded-2xl border border-glass-border bg-card-bg/90 hover:border-primary/50 shadow-lg hover:shadow-2xl hover:shadow-primary/10 overflow-hidden backdrop-blur-md transition-colors"
      >
        {/* Dynamic Radial Mouse Spotlight Glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
          style={{
            background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(59, 130, 246, 0.18), transparent 60%)`
          }}
        />

        {/* Certificate Image Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40 border-b border-glass-border flex items-center justify-center">
          {!imgLoaded && (
            <div className="absolute inset-0 bg-surface/80 flex items-center justify-center">
              <div className="flex items-center gap-2 text-xs font-mono text-primary animate-pulse">
                <ShieldCheck className="w-4 h-4" />
                <span>Loading image...</span>
              </div>
            </div>
          )}

          <Image
            src={cert.image}
            alt={cert.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImgLoaded(true)}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent pointer-events-none" />

          {/* Top Status Badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold backdrop-blur-md bg-background/80 text-text-primary border border-glass-border shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {cert.badgeText}
            </span>

            {cert.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-500 dark:text-amber-400 border border-amber-500/30 backdrop-blur-md">
                <Trophy className="w-3 h-3" />
                Featured
              </span>
            )}
          </div>

          {/* Hover Inspect Hint */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-[2px]">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-900 shadow-xl">
              <ZoomIn className="w-3.5 h-3.5" />
              Inspect Credential
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs text-text-tertiary font-mono">
              <span className="truncate">{cert.issuer}</span>
              <span className="shrink-0 flex items-center gap-1 text-[11px]">
                <Calendar className="w-3 h-3 text-text-muted" />
                {cert.date}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-text-primary group-hover:text-primary transition-colors leading-snug">
              {cert.title}
            </h3>

            {cert.score && (
              <p className="text-[11px] font-mono font-semibold text-primary truncate">
                {cert.score}
              </p>
            )}

            <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed pt-0.5">
              {cert.description}
            </p>
          </div>

          {/* Validated Skills Tags */}
          <div className="pt-2 border-t border-glass-border">
            <div className="flex flex-wrap gap-1">
              {cert.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-primary/10 text-primary border border-primary/20"
                >
                  {skill}
                </span>
              ))}
              {cert.skills.length > 3 && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-card-bg-hover text-text-muted border border-border">
                  +{cert.skills.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Verification Inspection Modal ────────────────────────────────────────────

function VerificationModal({
  cert,
  onClose,
  onPrev,
  onNext
}: {
  cert: Certificate;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useDialogFocus(true);
  const [copied, setCopied] = useState(false);
  const [preview,setPreview] = useState({certId:cert.id,index:0});
  const images = [{image:cert.image,label:cert.title,buttonLabel:"Certificate"},...(cert.gallery ?? []).map((image,index)=>({...image,buttonLabel:["Building hours","AI tools","Best finish","2026 summary"][index] || `Evidence ${index+1}`}))];
  const imageIndex = preview.certId === cert.id ? preview.index : 0;
  const activeImage = images[imageIndex] ?? images[0];

  // Keyboard navigation & escape listener
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  const handleCopyId = async () => {
    if (!cert.credentialId) return;
    try {
      await navigator.clipboard.writeText(cert.credentialId);
    } catch {
      setCopied(false);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog" aria-modal="true" aria-label={cert.title}
        className="relative w-full max-w-5xl rounded-3xl border border-glass-border bg-background shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-glass-border bg-card-bg/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-primary">
              Credential details
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Next/Prev on desktop header */}
            <div className="hidden sm:flex items-center gap-1 mr-2">
              <button
                type="button"
                onClick={onPrev}
                className="w-8 h-8 rounded-lg border border-border hover:border-primary/40 bg-card-bg hover:bg-card-bg-hover flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                title="Previous Credential (Left Arrow)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                className="w-8 h-8 rounded-lg border border-border hover:border-primary/40 bg-card-bg hover:bg-card-bg-hover flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                title="Next Credential (Right Arrow)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl border border-border bg-card-bg hover:bg-card-bg-hover flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer active:scale-95"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Main Content: Split View (Image on Left, Technical Breakdown on Right) */}
        <div className="block lg:grid lg:grid-cols-12 lg:items-start overflow-y-auto max-h-[calc(92vh-58px)]">
          {/* Left Column: Certificate Preview (Col 7) */}
          <div data-credential-preview className="lg:col-span-7 bg-section-alt p-4 sm:p-6 flex flex-col items-center justify-center relative min-h-[260px] sm:min-h-[400px]">
            <div
              key={activeImage.image}
              className="relative w-full shrink-0 max-h-[55vh] flex items-center justify-center rounded-xl overflow-hidden border border-glass-border bg-black/40 shadow-2xl">
              <Image
                src={activeImage.image}
                alt={activeImage.label}
                width={1600}
                height={1100}
                quality={95}
                preload
                className="w-auto h-auto max-h-[52vh] max-w-full object-contain rounded-lg"
              />
            </div>

            <div className="mt-3 flex items-center gap-3 text-xs font-mono text-text-tertiary">
              <a
                href={activeImage.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full-Resolution Asset</span>
              </a>
            </div>
            {images.length > 1 && <div role="group" aria-label="Achievement evidence" className="mt-4 w-full space-y-2">
              <p className="text-xs text-text-secondary">Certificate and platform recap</p>
              <div className="flex flex-wrap gap-2">
                {images.map((image,index)=><button key={image.image} type="button" aria-pressed={imageIndex===index} aria-label={`${image.buttonLabel}: ${image.label}`} onClick={()=>setPreview({certId:cert.id,index})} className={`rounded-lg border px-3 py-2 text-xs text-left transition-colors ${imageIndex===index ? "border-primary bg-primary/15 text-primary" : "border-border bg-card-bg text-text-secondary hover:border-primary/40"}`}>{image.buttonLabel}</button>)}
              </div>
              <p role="status" className="text-xs text-text-secondary">{activeImage.label}</p>
            </div>}
          </div>

          {/* Right Column: Metadata & Technical Verification (Col 5) */}
          <div data-credential-details className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between space-y-5 bg-card-bg/80 border-t lg:border-t-0 lg:border-l border-glass-border">
            <div className="space-y-4">
              {/* Category & Verified Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  {cert.badgeText}
                </span>
                <span className="text-xs font-mono text-text-muted">{cert.date}</span>
              </div>

              {/* Title & Issuer */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                  {cert.title}
                </h2>
                <p className="text-sm font-medium text-secondary mt-1">{cert.issuer}</p>
              </div>

              {/* Credential ID / Verification Chip */}
              {cert.credentialId && (
                <div className="rounded-xl border border-glass-border bg-card-bg p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-text-muted font-bold">
                      Credential ID
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyId}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-primary hover:underline cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-mono text-text-secondary font-semibold break-all">
                    {cert.credentialId}
                  </p>
                </div>
              )}

              {/* Score / Grade Breakdown */}
              {cert.score && (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold block">
                    Details
                  </span>
                  <p className="text-xs font-semibold text-text-primary mt-0.5">{cert.score}</p>
                  {cert.grade && (
                    <p className="text-[11px] font-mono text-text-tertiary mt-1">{cert.grade}</p>
                  )}
                </div>
              )}

              {/* Description */}
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-normal">
                {cert.description}
              </p>

              {/* Validated Skills */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-primary block">
                  Core Competencies Validated
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-card-bg border border-border text-text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Bottom Controls */}
            <div className="pt-4 border-t border-glass-border flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  className="px-3 py-2 rounded-xl border border-border hover:border-primary/40 bg-card-bg hover:bg-card-bg-hover text-xs font-medium text-text-primary transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="px-3 py-2 rounded-xl border border-border hover:border-primary/40 bg-card-bg hover:bg-card-bg-hover text-xs font-medium text-text-primary transition-colors flex items-center gap-1 cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-md shadow-primary/20 transition-all flex items-center gap-1.5"
                >
                  <span>Verify Live</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Certifications Showcase Component ───────────────────────────────────

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const quickSuggestions = ["AWS", "HackerRank", "Docker", "Cloud", "AI"];
  const trimmedSearch = search.trim().toLowerCase();
  const allCertTerms = Array.from(
    new Set(certifications.flatMap((c) => [c.title, c.issuer, ...c.skills]))
  );
  const certSuggestions = trimmedSearch
    ? allCertTerms
        .filter((term) => term.toLowerCase().includes(trimmedSearch) && term.toLowerCase() !== trimmedSearch)
        .slice(0, 6)
    : [];

  // Category counts
  const counts = CATEGORIES.reduce<Record<Category, number>>((acc, cat) => {
    acc[cat.id] =
      cat.id === "all"
        ? certifications.length
        : certifications.filter((c) => c.category === cat.id).length;
    return acc;
  }, {} as Record<Category, number>);

  // Filter and sort credentials
  const allFiltered = certifications
    .filter((c) => activeCategory === "all" || c.category === activeCategory)
    .filter((c) => [c.title, c.issuer, ...c.skills].join(" ").toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const INITIAL_COUNT = 6;
  const shouldLimit = activeCategory === "all" && !search.trim() && !isExpanded && allFiltered.length > INITIAL_COUNT;
  const visible = shouldLimit ? allFiltered.slice(0, INITIAL_COUNT) : allFiltered;
  const remainingCount = allFiltered.length - INITIAL_COUNT;

  // Next / Prev navigation within modal
  const handleNext = () => {
    if (!selectedCert) return;
    const currentIndex = allFiltered.findIndex((c) => c.id === selectedCert.id);
    const nextIndex = (currentIndex + 1) % allFiltered.length;
    setSelectedCert(allFiltered[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedCert) return;
    const currentIndex = allFiltered.findIndex((c) => c.id === selectedCert.id);
    const prevIndex = (currentIndex - 1 + allFiltered.length) % allFiltered.length;
    setSelectedCert(allFiltered[prevIndex]);
  };

  return (
    <section id="certifications" className="py-14 md:py-16 px-4 relative overflow-hidden bg-section-alt">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)]" />
        <div className="absolute bottom-1/4 right-1/4 w-[26rem] h-[26rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.07)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* ── Section Header ─────────────────────────────────── */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-1 text-xs uppercase tracking-[0.24em] text-text-tertiary backdrop-blur-md mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            Credentials &amp; Honors
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-2 text-text-primary tracking-tight">
            Industry Certifications{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-500 to-secondary">
              &amp; Awards
            </span>
          </h2>

          <p className="text-text-tertiary text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            {certifications.length} certificates, competition records and event photographs documenting learning and participation.
          </p>
        </div>

        {/* Search with Live Suggestions & Quick Chips */}
        <div className="max-w-xl mx-auto mb-4 relative z-20">
          <label htmlFor="certificate-search" className="sr-only">Search credentials</label>
          <div className="relative group">
            <Search className="w-4 h-4 text-text-tertiary group-focus-within:text-primary transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              id="certificate-search"
              type="text"
              role="searchbox"
              value={search}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
              onKeyDown={(e) => { if (e.key === "Escape") setSearchOpen(false); }}
              onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }}
              placeholder="Search by title, issuer or skill (e.g. AWS, HackerRank)..."
              className="w-full rounded-xl border border-border bg-card-bg pl-11 pr-10 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary shadow-sm transition-all duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => { setSearch(""); setSearchOpen(false); }}
                aria-label="Clear credential search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-card-bg-hover transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {searchOpen && certSuggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Credential search suggestions"
                className="animate-dropdown-in absolute left-0 right-0 mt-1.5 rounded-xl border border-border bg-surface shadow-xl overflow-hidden py-1 z-30"
              >
                {certSuggestions.map((term) => (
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
            <span role="status" className="text-[11px] font-mono text-text-secondary ml-1">
              · {allFiltered.length} {allFiltered.length === 1 ? "credential" : "credentials"} found
            </span>
          </div>
        </div>

        {/* ── Category Filter Tabs (Swipeable on Mobile) ─────── */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-6 md:mb-7 overflow-x-auto no-scrollbar py-1 px-1 -mx-2 px-2 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setIsExpanded(false);
                }}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30 border border-primary"
                    : "text-text-secondary hover:text-text-primary bg-card-bg border border-border hover:border-primary/40"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-card-bg-hover text-text-muted"
                  }`}
                >
                  {counts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Credentials Grid ───────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {visible.map((cert, index) => (
              <div
                key={`${activeCategory}-${trimmedSearch ? "q" : "all"}-${cert.id}`}
                style={{ animationDelay: `${Math.min(index, 5) * 35}ms` }}
                className="animate-card-enter h-full"
              >
                <CredentialCard
                  cert={cert}
                  onClick={() => setSelectedCert(cert)}
                />
              </div>
            ))}
        </div>
        {allFiltered.length === 0 && <p className="text-center text-text-secondary">No credentials match your search. Try another term or category.</p>}

        {/* ── Show More / Show Less Button ─────────────────────── */}
        {allFiltered.length > INITIAL_COUNT && activeCategory === "all" && !search.trim() && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 bg-card-bg border border-border hover:border-primary text-text-primary hover:text-primary shadow-lg hover:shadow-primary/15 cursor-pointer backdrop-blur-md group font-mono"
            >
              <span>
                {isExpanded
                  ? "Show Less Credentials"
                  : `Explore All ${allFiltered.length} Credentials (+${remainingCount} more)`}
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

      {/* ── Technical Verification Lightbox Modal ────────────── */}
        {selectedCert && (
          <VerificationModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
    </section>
  );
}
