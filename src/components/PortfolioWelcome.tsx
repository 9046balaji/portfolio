"use client";

import { useDialogFocus } from "./useDialogFocus";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, Terminal, Code2, ArrowRight, MapPin, CheckCircle2, Shield, Server, Cloud, Workflow } from "lucide-react";

const TERMINAL_LOGS = [
  { time: "0.1s", text: "SIMULATION: check out source", color: "text-primary" },
  { time: "0.8s", text: "SIMULATION: inspect configuration", color: "text-primary" },
  { time: "1.6s", text: "SIMULATION: run example checks", color: "text-primary" },
  { time: "2.4s", text: "SIMULATION: build container images", color: "text-primary" },
  { time: "3.2s", text: "SIMULATION COMPLETE — no deployment performed", color: "text-secondary font-bold" },
];

const EXPERTISE_TAGS = [
  { icon: Cloud, label: "AWS Cloud Infrastructure" },
  { icon: Server, label: "Docker & Kubernetes" },
  { icon: Workflow, label: "7-Stage CI/CD & Jenkins" },
  { icon: Terminal, label: "Bash & Linux Sysadmin" },
];

const FULL_INTRO_DURATION = 3200;
const SHORT_INTRO_DURATION = 1000;
const PLAY_COUNT_KEY = "portfolio_welcome_play_count";
const SESSION_SEEN_KEY = "portfolio_welcome_seen_session";
let autoPlayedThisDocument = false;

function shouldAutoPlayWelcome(): boolean {
  try {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const navType = nav?.type;
    // Never replay when navigating back/forward to the homepage.
    if (navType === "back_forward") return false;
    // Explicit browser reload always replays (duration shortens from 3rd+ play).
    if (navType === "reload") return true;
    // Avoid replaying when returning to "/" inside the same tab session.
    if (sessionStorage.getItem(SESSION_SEEN_KEY) === "1") return false;
    sessionStorage.setItem(SESSION_SEEN_KEY, "1");
    return true;
  } catch {
    return true;
  }
}

function nextIntroDuration(): number {
  try {
    const count = Number(localStorage.getItem(PLAY_COUNT_KEY) || "0") + 1;
    localStorage.setItem(PLAY_COUNT_KEY, String(count));
    return count >= 3 ? SHORT_INTRO_DURATION : FULL_INTRO_DURATION;
  } catch {
    return FULL_INTRO_DURATION;
  }
}

export default function PortfolioWelcome() {
  const [visible,setVisible] = useState(false);
  const [progress,setProgress] = useState(0);
  const [playing,setPlaying] = useState(false);
  const elapsed = useRef(0);
  const durationRef = useRef(FULL_INTRO_DURATION);
  useDialogFocus(visible);

  const start = useCallback(() => {
    durationRef.current = nextIntroDuration();
    elapsed.current = 0;
    setProgress(0);
    setPlaying(true);
    setVisible(true);
  },[]);
  const close = useCallback(() => {
    setVisible(false);
    setPlaying(false);
  },[]);

  // Run once per browser document, skipping back/forward navigation and
  // same-tab returns so opening a project/certificate and going back never replays it.
  useEffect(() => {
    if (autoPlayedThisDocument) return;
    const frame = requestAnimationFrame(() => {
      if (autoPlayedThisDocument) return;
      autoPlayedThisDocument = true;
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        shouldAutoPlayWelcome()
      ) {
        start();
      }
    });
    return () => cancelAnimationFrame(frame);
  },[start]);

  useEffect(() => {
    if (!visible || !playing) return;
    const duration = durationRef.current;
    const started = performance.now() - elapsed.current;
    const tick = () => {
      elapsed.current = Math.min(duration,performance.now()-started);
      setProgress(Math.min(100,Math.round(elapsed.current/duration*100)));
      if (elapsed.current >= duration) {
        clearInterval(interval);
        setPlaying(false);
      }
    };
    const interval = window.setInterval(tick,50);
    document.addEventListener("visibilitychange",tick);
    return () => {clearInterval(interval);document.removeEventListener("visibilitychange",tick);};
  },[visible,playing]);

  // Completion owns its close timer independently from playback. Pausing the
  // progress interval at 100% must not cancel the automatic dismissal.
  useEffect(() => {
    if (!visible || progress !== 100) return;
    const timer = window.setTimeout(close,250);
    return () => clearTimeout(timer);
  },[visible,progress,close]);

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.portfolioWelcome = "active";
    window.dispatchEvent(new Event("portfolio-welcome-visibility"));
    const onKey = (event:KeyboardEvent) => {if (event.key === "Escape") close();};
    window.addEventListener("keydown",onKey);
    return () => {
      window.removeEventListener("keydown",onKey);
      document.body.style.overflow=previousOverflow;
      delete document.documentElement.dataset.portfolioWelcome;
      window.dispatchEvent(new Event("portfolio-welcome-visibility"));
    };
  },[visible,close]);

  const currentLogIndex = progress >= 90 ? 4 : progress >= 70 ? 3 : progress >= 45 ? 2 : progress >= 20 ? 1 : 0;
  const statusText = progress === 100 ? "SIMULATION COMPLETE" : ["INITIALIZING CLOUD-NATIVE STACK...","INSPECTING EXAMPLE CONFIGURATION...","RUNNING EXAMPLE CHECKS...","BUILDING EXAMPLE IMAGES...","FINISHING SIMULATION..."][currentLogIndex];

  return <>
    <button type="button" aria-haspopup="dialog" aria-expanded={visible} aria-controls="welcome-introduction" className="text-sm text-primary underline underline-offset-4" onClick={start}>Replay welcome introduction</button>
    {visible && createPortal(
    <>
      {visible && (
        <div

          id="welcome-introduction" role="dialog" aria-modal="true" aria-label="Deployment simulation"
          className="fixed inset-0 z-[9999] flex flex-col justify-between p-3.5 sm:p-6 md:p-8 bg-background text-foreground select-none overflow-x-hidden overflow-y-auto min-h-[100dvh] h-[100dvh]"
        >
          {/* ── Top Navigation Bar ── */}
          <div className="flex items-center justify-between w-full max-w-6xl mx-auto z-10 shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] sm:text-xs text-text-tertiary">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span className="font-bold text-text-primary hidden sm:inline">KONDA BALAJI RAO</span>
              <span className="text-text-muted hidden sm:inline">•</span>
              <span className="flex items-center gap-1 text-text-tertiary">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" /> Andhra Pradesh, India
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[11px] font-mono border border-border bg-card-bg/60 text-text-tertiary">
                Deployment simulation
              </span>
              <button type="button" onClick={() => {if (progress === 100) start(); else setPlaying(current=>!current);}} className="text-xs text-primary px-3 py-2 rounded-full border border-border bg-card-bg">{progress === 100 ? "Replay" : playing ? "Pause" : "Resume"}</button>
              <button
                onClick={close}
                className="text-[11px] sm:text-xs font-mono text-text-tertiary hover:text-primary transition-colors px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-card-bg hover:bg-card-bg-hover cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <span>Skip (Esc)</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          </div>

          {/* ── Center Content: Developer Name, Expertise & Live Terminal ── */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center max-w-4xl mx-auto space-y-3 sm:space-y-4 md:space-y-5 py-2">
            {/* Monogram Badge */}
            <div

              className="relative"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shadow-2xl relative z-10 backdrop-blur-md">
                <Code2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-primary/30 blur-xl animate-pulse" />
            </div>

            {/* Main Title & Role */}
            <div>
              <h1

                className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-text-primary"
              >
                Konda Balaji Rao
              </h1>

              <p

                className="mt-2 sm:mt-3 text-[11px] sm:text-sm md:text-base text-primary font-mono font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 sm:gap-2 px-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Cloud &amp; DevOps Engineer · Roles &amp; Internships</span>
              </p>
            </div>

            {/* Expertise Badges Pill Grid */}
            <div

              className="flex flex-wrap justify-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1 max-w-xl"
            >
              {EXPERTISE_TAGS.map((tag) => {
                const Icon = tag.icon;
                return (
                  <span
                    key={tag.label}
                    className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-card-bg border border-border text-[10px] sm:text-xs font-mono text-text-secondary shadow-sm"
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                    {tag.label}
                  </span>
                );
              })}
            </div>

            {/* Live Terminal Log Box */}
            <div

              className="w-full max-w-lg rounded-xl border border-border bg-card-bg p-3 sm:p-4 text-left font-mono text-[10px] sm:text-xs shadow-sm text-text-secondary"
            >
              <div className="flex items-center justify-between pb-1.5 sm:pb-2 mb-1.5 sm:mb-2 border-b border-border text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <span className="w-2 h-2 rounded-full bg-green-500/80" />
                  <span className="text-[9px] sm:text-[10px] ml-1.5 text-text-tertiary">simulated-deploy.log</span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-secondary font-bold">AWS / SRE</span>
              </div>

              <div className="space-y-1 sm:space-y-1.5 max-h-[105px] sm:max-h-none overflow-hidden">
                {TERMINAL_LOGS.slice(0, currentLogIndex + 1).map((log, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 sm:gap-2 animate-fadeIn truncate">
                    <span className="text-text-tertiary text-[9px] sm:text-[10px] shrink-0">[{log.time}]</span>
                    <span className={`${log.color} truncate`}>{log.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Bottom Progress Bar & Counter ── */}
          <div className="relative z-10 w-full max-w-xl mx-auto space-y-2 sm:space-y-2.5 shrink-0">
            <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs text-text-tertiary">
              <span className="flex items-center gap-1.5 sm:gap-2 truncate pr-2">
                <Terminal className="w-3.5 h-3.5 text-primary shrink-0 animate-pulse" />
                <span role="status" className="truncate">{statusText}</span>
              </span>
              <span className="font-bold text-text-primary text-sm sm:text-base tabular-nums shrink-0">{progress}%</span>
            </div>

            {/* Glowing Line Loader */}
            <div role="progressbar" aria-label="Welcome introduction progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="relative h-1.5 sm:h-2 w-full bg-card-bg rounded-full overflow-hidden border border-border shadow-inner">
              <div
                className="h-full transition-transform duration-200 ease-linear motion-reduce:transition-none bg-gradient-to-r from-primary via-blue-500 to-indigo-500 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"
                style={{ transform: `scaleX(${progress/100})`, transformOrigin: "left" }}

              />
            </div>

            {/* Live Metrics Row */}
            <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-mono text-text-tertiary pt-0.5">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" /> AWS Cloud Practitioner
              </span>
              <span className="flex items-center gap-1">
                <Server className="w-3 h-3 text-blue-500 shrink-0" /> Docker &amp; Kubernetes
              </span>
              <span className="hidden xs:flex sm:flex items-center gap-1">
                <Shield className="w-3 h-3 text-purple-500 shrink-0" /> 7-Stage CI/CD
              </span>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(700px,100vw)] h-[min(700px,100dvh)] bg-[radial-gradient(ellipse,rgba(59,130,246,0.12),transparent_70%)] rounded-full" />
          </div>
        </div>
      )}
    </>, document.body)}
  </>;
}
