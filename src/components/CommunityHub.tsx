"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { communityV2, communitySnapshot, saveCommunityFeedback, saveInquiry } from "@/lib/community";
import CommunityAccount from "./CommunityAccount";
import ContactVerification from "./ContactVerification";
import CommunityEntries from "./CommunityEntries";
import {
  Send,
  MessageSquare,
  Vote,
  Sparkles,
  CheckCircle2,
  Building,
  User,
  Mail,
  Briefcase,
  ThumbsUp,
  Clock,
  ShieldCheck,
  Award,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
async function loadDatabase() {
  const { getSupabase } = await import("@/lib/supabase");
  return getSupabase();
}

// ── Role Type Options for Inquiries (Highlighting Internships) ──
const ROLE_OPTIONS = [
  "Full-Time DevOps Engineer",
  "Cloud & DevOps Internship",
  "DevSecOps Engineer",
  "AI Infrastructure & MLOps Internship",
  "Applied AI Engineer",
  "Site Reliability Engineer (SRE)",
  "Cloud & Platform Engineer",
  "AI/ML Infrastructure Engineer",
  "General Collaboration / Other",
];

type Entry = {
  id: number;
  name: string;
  role: string;
  message: string;
  timestamp: string;
};

const POLL_OPTIONS = [
  {
    id: "eks-karpenter",
    title: "AWS EKS Multi-Region Cluster & Karpenter",
    detail: "Zero-node autoscaling with Karpenter, Spot instance cost optimization , and Route 53 active-active failover across AWS regions.",
    badge: "Kubernetes & AWS",
    tools: "EKS · Karpenter · Helm · Route 53",
  },
  {
    id: "argocd-gitops",
    title: "ArgoCD GitOps & Progressive Canary Rollouts",
    detail: "Declarative GitOps deployment with Argo Rollouts, automated progressive traffic shifting, and Prometheus metric-based automated rollbacks.",
    badge: "GitOps & CI/CD",
    tools: "ArgoCD · Rollouts · Prometheus · GitHub",
  },
  {
    id: "vault-mtls",
    title: "Zero-Trust DevSecOps with HashiCorp Vault",
    detail: "Dynamic database credentials leasing, mTLS service-to-service encryption with Istio mesh, and Trivy automated image security gates in CI/CD.",
    badge: "DevSecOps & Security",
    tools: "HashiCorp Vault · Istio · Trivy · mTLS",
  },
  {
    id: "otel-jaeger",
    title: "Full-Stack Observability with OpenTelemetry",
    detail: "End-to-end distributed P95/P99 latency tracing across microservices using OpenTelemetry Collector, Grafana Tempo, and Loki centralized logs.",
    badge: "SRE & Telemetry",
    tools: "OTel · Tempo · Loki · Prometheus",
  },
  {
    id: "serverless-aws",
    title: "Serverless Event-Driven Platform on AWS",
    detail: "Modular Terraform IaC provisioning AWS Lambda, Amazon EventBridge bus, SQS FIFO queues, DynamoDB streams, and CloudWatch alarms.",
    badge: "Cloud Architecture",
    tools: "Terraform · Lambda · EventBridge · SQS",
  },
  {
    id: "mlops-kserve",
    title: "Production MLOps on Kubernetes with KServe",
    detail: "High-throughput model serving with KServe v2 data plane, NVIDIA Triton Inference Server, Ray distributed training cluster, and MLflow registry.",
    badge: "MLOps & AI Systems",
    tools: "KServe · Triton · Ray · MLflow",
  },
];

// ── 1-Click Skill Endorsement Catalog ──
const INITIAL_ENDORSEMENTS: Record<string, { label: string; icon: string; count: number; category: string }> = {
  docker: { label: "Docker & Containers", icon: "🐳", count: 0, category: "Containers" },
  jenkins: { label: "7-Stage Jenkins CI/CD", icon: "🛠️", count: 0, category: "Automation" },
  aws: { label: "AWS Cloud Infrastructure", icon: "☁️", count: 0, category: "Cloud" },
  terraform: { label: "Terraform Modular IaC", icon: "📜", count: 0, category: "IaC" },
  k8s: { label: "Kubernetes & Helm", icon: "☸️", count: 0, category: "Orchestration" },
  prometheus: { label: "Prometheus & Grafana SRE", icon: "📈", count: 0, category: "Observability" },
  linux: { label: "Linux Sysadmin & Bash", icon: "🐧", count: 0, category: "Systems" },
  fastapi: { label: "FastAPI Model Serving", icon: "⚡", count: 0, category: "AI/ML" },
};

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState<"inquiry" | "guestbook" | "poll" | "endorsements">("inquiry");

  // ── 1. Recruiter Inquiry State ──
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryCompany, setInquiryCompany] = useState("");
  const [inquiryRole, setInquiryRole] = useState(ROLE_OPTIONS[0]);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [captcha,setCaptcha] = useState("");
  const [website,setWebsite] = useState("");
  const [captchaAttempt,setCaptchaAttempt] = useState(0);
  const [requestId,setRequestId] = useState("");
  const [communityError,setCommunityError] = useState("");
  const [communityPending,setCommunityPending] = useState(false);
  const [sharedLoaded,setSharedLoaded] = useState(false);

  // ── 2. Guestbook State ──
  const [guestbookEntries, setGuestbookEntries] = useState<Entry[]>([]);
  const [gbName, setGbName] = useState("");
  const [gbRole, setGbRole] = useState("Fellow Engineer");
  const [gbMessage, setGbMessage] = useState("");
  const [gbSubmitting, setGbSubmitting] = useState(false);
  const [gbSuccess, setGbSuccess] = useState(false);

  // ── 3. Roadmap Poll State ──
  const [pollVotes, setPollVotes] = useState<Record<string, number>>({});
  const [inquiryError, setInquiryError] = useState("");
  const [guestError, setGuestError] = useState("");
  const [userVotedOption, setUserVotedOption] = useState<string | null>(null);

  // ── 4. Skill Endorsements State ──
  const [endorsements, setEndorsements] = useState(INITIAL_ENDORSEMENTS);
  const [userEndorsed, setUserEndorsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    if (communityV2) {
      let generation = 0;
      const refresh = async () => {
        const current = ++generation;
        try {
          const snapshot = await communitySnapshot();
          if (!active || current !== generation) return;
          const votes: Record<string,number> = {};
          const skills = Object.fromEntries(Object.entries(INITIAL_ENDORSEMENTS).map(([key,value])=>[key,{...value}]));
          for (const row of snapshot.counts) {
            if (row.kind === "poll") votes[row.value] = row.count;
            if (row.kind === "endorsement" && skills[row.subject]) skills[row.subject].count = row.count;
          }
          setPollVotes(votes); setEndorsements(skills);
          setUserVotedOption(snapshot.mine.find(row=>row.kind === "poll")?.value ?? null);
          setUserEndorsed(Object.fromEntries(snapshot.mine.filter(row=>row.kind === "endorsement").map(row=>[row.subject,true])));
          setGuestbookEntries(snapshot.entries.map(row=>({id:row.id,name:row.name,role:row.role_badge,message:row.message,timestamp:new Date(row.created_at).toLocaleDateString()})));
          setCommunityError("");
          setSharedLoaded(true);
        } catch { if (active) setCommunityError("Shared community could not load. Please try again later."); }
      };
      void refresh();
      const visibleRefresh = () => { if (document.visibilityState === "visible") void refresh(); };
      const interval = window.setInterval(visibleRefresh,15000);
      window.addEventListener("focus",visibleRefresh);
      window.addEventListener("community-changed",visibleRefresh);
      return () => {active = false; clearInterval(interval); window.removeEventListener("focus",visibleRefresh); window.removeEventListener("community-changed",visibleRefresh);};
    }
    if (activeTab !== "guestbook") return;
    async function loadCommunity() {
      const db = await loadDatabase();
      if (!db) return;
      const { data, error } = await db.from("guestbook_entries")
        .select("id,name,role_badge,message,created_at")
        .order("created_at", { ascending: false }).limit(10).abortSignal(AbortSignal.timeout(12000));
      if (!active) return;
      if (error || !data) {setGuestError("The guestbook could not load. Please try later.");return;}
      setGuestbookEntries(current => [
        ...current,
        ...data.filter(row => !current.some(entry => entry.id === row.id)).map(row => ({
          id: row.id, name: row.name, role: row.role_badge || "Visitor",
          message: row.message, timestamp: new Date(row.created_at).toLocaleDateString()
        }))
      ]);
    }
    void loadCommunity().catch(()=>{if (active) setGuestError("The guestbook could not load. Please try later.");});
    return () => { active = false; };
  }, [activeTab]);

  useEffect(() => {
    if (communityV2) return;
    const restore = requestAnimationFrame(() => {
      try {
        const vote = localStorage.getItem("portfolio_user_voted_option");
        if (vote && POLL_OPTIONS.some(option => option.id === vote)) {
          setUserVotedOption(vote);
          setPollVotes({ [vote]: 1 });
        }
        const selected = JSON.parse(localStorage.getItem("portfolio_user_endorsed_skills") || "{}");
        setUserEndorsed(selected || {});
        setEndorsements(Object.fromEntries(Object.entries(INITIAL_ENDORSEMENTS).map(
          ([key, skill]) => [key, { ...skill, count: selected?.[key] ? 1 : 0 }]
        )));
      } catch { /* Invalid browser preferences are optional. */ }
    });
    return () => cancelAnimationFrame(restore);
  }, []);

  // ── Handle Recruiter Inquiry Submit ──
  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim() || !inquiryMessage.trim()) return;

    if (inquirySubmitting) return;
    setInquirySubmitting(true);

    const payload = {
      name: inquiryName.trim(),
      email: inquiryEmail.trim(),
      company: inquiryCompany.trim() || "Not specified",
      role_type: inquiryRole,
      message: inquiryMessage.trim(),
    };

    setInquiryError("");
    setInquirySent(false);
    try {
      const id = requestId || crypto.randomUUID();
      setRequestId(id);
      await saveInquiry(payload,id,captcha,website);
    } catch {
      setInquiryError("Could not confirm submission. Your message is still here. Retry or email balajikonda9046@gmail.com.");
      return;
    } finally {
      setInquirySubmitting(false);
      setCaptcha("");
      setCaptchaAttempt(current=>current+1);
    }
    setInquirySent(true);
    setInquiryName("");
    setInquiryEmail("");
    setInquiryCompany("");
    setInquiryMessage("");
    setRequestId("");

    setTimeout(() => setInquirySent(false), 6000);
  };

  // ── Handle Guestbook Submit ──
  const handleGuestbookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gbName.trim() || !gbMessage.trim()) return;

    if (gbSubmitting) return;
    setGbSubmitting(true);

    setGuestError("");
    setGbSuccess(false);
    try {
      const db = await loadDatabase();
      if (!db) throw new Error("Unavailable");
      if (communityV2) {
        const {data,error} = await db.auth.getSession();
        if (error || !data.session) throw new Error("Sign in required");
        const result = await db.from("community_guestbook").insert({name:gbName.trim(),role_badge:gbRole.trim() || "Visitor",message:gbMessage.trim()}).abortSignal(AbortSignal.timeout(12000));
        if (result.error) throw result.error;
        setGbSuccess(true); setGbName(""); setGbMessage("");
        window.dispatchEvent(new Event("community-changed"));
        return;
      }
      const { data, error } = await db.from("guestbook_entries").insert({
        name: gbName.trim(), role_badge: gbRole.trim() || "Visitor", message: gbMessage.trim()
      }).select("id,name,role_badge,message").abortSignal(AbortSignal.timeout(12000)).single();
      if (error || !data) throw error;
      setGuestbookEntries(entries => [{
        id: data.id, name: data.name, message: data.message, role: data.role_badge, timestamp: "Just now"
      }, ...entries.filter(entry => entry.id !== data.id)]);
    } catch {
      setGuestError(communityV2 ? "Sign in to post. If signed in, your entry could not be confirmed; please retry later." : "Could not confirm your guestbook entry. Check the guestbook before retrying.");
      return;
    } finally {
      setGbSubmitting(false);
    }
    setGbSuccess(true);
    setGbName("");
    setGbMessage("");

    setTimeout(() => setGbSuccess(false), 4000);
  };

  // ── Handle Poll Vote ──
  const handleVote = async (optionId: string) => {
    if (communityPending) return;
    if (userVotedOption === optionId) return;
    if (communityV2) {
      setCommunityPending(true); setCommunityError("");
      try {
        await saveCommunityFeedback("poll","roadmap",optionId);
        window.dispatchEvent(new Event("community-changed"));
      } catch (error) {setCommunityError(error instanceof Error ? error.message : "Could not save vote.");}
      finally {setCommunityPending(false);}
      return;
    }

    const previousVote = userVotedOption;
    const updated = { ...pollVotes };

    if (previousVote && updated[previousVote]) {
      updated[previousVote] = Math.max(0, updated[previousVote] - 1);
    }
    updated[optionId] = (updated[optionId] || 0) + 1;

    setPollVotes(updated);
    setUserVotedOption(optionId);


    try {localStorage.setItem("portfolio_user_voted_option", optionId);} catch {setCommunityError("Your choice will last for this visit only.");}
  };

  // ── Handle 1-Click Skill Endorsement ──
  const handleEndorseSkill = async (key: string) => {
    if (communityPending) return;
    if (communityV2) {
      setCommunityPending(true); setCommunityError("");
      try {
        await saveCommunityFeedback("endorsement",key,"1",!!userEndorsed[key]);
        window.dispatchEvent(new Event("community-changed"));
      } catch (error) {setCommunityError(error instanceof Error ? error.message : "Could not save endorsement.");}
      finally {setCommunityPending(false);}
      return;
    }
    const isAlready = !!userEndorsed[key];
    const newCount = (endorsements[key]?.count || 0) + (isAlready ? -1 : 1);

    const updated = {
      ...endorsements,
      [key]: { ...endorsements[key], count: Math.max(0, newCount) },
    };
    const updatedUser = { ...userEndorsed, [key]: !isAlready };

    setEndorsements(updated);
    setUserEndorsed(updatedUser);


    try {localStorage.setItem("portfolio_user_endorsed_skills", JSON.stringify(updatedUser));} catch {setCommunityError("Your choice will last for this visit only.");}
  };

  const totalVotes = Object.values(pollVotes).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl border border-glass-border bg-card-bg/85 backdrop-blur-xl shadow-2xl p-4 sm:p-6 md:p-8 space-y-6">
      <CommunityAccount />
      {communityError && <p role="status" className="text-sm text-text-secondary">{communityError}</p>}
      {/* Interactive Tabs Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary font-medium mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
            Community
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-text-primary">
            Get in touch and share feedback
          </h3>
        </div>

        {/* Tab Switcher Pills */}
        <div className="w-full sm:w-auto overflow-x-auto no-scrollbar flex items-center gap-1.5 p-1 rounded-2xl bg-section-alt border border-border/80 text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab("inquiry")}
            aria-pressed={activeTab === "inquiry"}
            className={`px-3 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-95 min-h-[36px] ${
              activeTab === "inquiry"
                ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
                : "text-text-tertiary hover:text-text-primary hover:bg-card-bg"
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Reach Out</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("endorsements")}
            aria-pressed={activeTab === "endorsements"}
            className={`px-3 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-95 min-h-[36px] ${
              activeTab === "endorsements"
                ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
                : "text-text-tertiary hover:text-text-primary hover:bg-card-bg"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Endorse Skills</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("guestbook")}
            aria-pressed={activeTab === "guestbook"}
            className={`px-3 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-95 min-h-[36px] ${
              activeTab === "guestbook"
                ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
                : "text-text-tertiary hover:text-text-primary hover:bg-card-bg"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Guestbook</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("poll")}
            aria-pressed={activeTab === "poll"}
            className={`px-3 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-95 min-h-[36px] ${
              activeTab === "poll"
                ? "bg-primary text-white font-bold shadow-md shadow-primary/25"
                : "text-text-tertiary hover:text-text-primary hover:bg-card-bg"
            }`}
          >
            <Vote className="w-3.5 h-3.5" />
            <span>DevOps Lab Poll</span>
          </button>
        </div>
      </div>

      {/* ── TAB 1: RECRUITER INQUIRY FORM (FULL-TIME & INTERNSHIP FOCUSED) ── */}
      {activeTab === "inquiry" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-12 gap-6 items-start"
        >
          {/* Left Context Card */}
          <div className="md:col-span-5 space-y-4 p-5 rounded-2xl bg-gradient-to-br from-primary/10 via-card-bg to-secondary/10 border border-border/80">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Engineering opportunities</span>
            </div>
            <h4 className="text-lg font-bold text-text-primary">
              Open to Full-Time Engineering Roles &amp; Internships
            </h4>
            <p className="text-xs md:text-sm text-text-tertiary leading-relaxed">
              Share the role, team and expected start date so I can follow up.
            </p>

            <div className="space-y-2 pt-2 border-t border-border/60 text-xs font-mono text-text-secondary">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for Full-Time Roles &amp; Internships</span>
              </div>
              <div className="flex items-center gap-2 text-text-tertiary">
                <Clock className="w-3.5 h-3.5 text-secondary" />
                <span>Final semester · Graduating in 2027</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleInquirySubmit} className="md:col-span-7 space-y-4">
            {communityV2 && <div className="hidden" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={event=>setWebsite(event.target.value)} /></label></div>}
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="inquiryName" className="block text-xs font-mono text-text-secondary mb-1">
                  Your Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-text-tertiary absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    maxLength={80} id="inquiryName" value={inquiryName}
                    onChange={(e) => {setInquiryName(e.target.value);setRequestId("");}}
                    placeholder="e.g., Alex Vance"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary transition-colors font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiryEmail" className="block text-xs font-mono text-text-secondary mb-1">
                  Email Address <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-text-tertiary absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    maxLength={254} id="inquiryEmail" value={inquiryEmail}
                    onChange={(e) => {setInquiryEmail(e.target.value);setRequestId("");}}
                    placeholder="alex@company.com"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary transition-colors font-sans"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="inquiryCompany" className="block text-xs font-mono text-text-secondary mb-1">
                  Company / Organization
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-text-tertiary absolute left-3 top-3" />
                  <input
                    type="text"
                    maxLength={120} id="inquiryCompany" value={inquiryCompany}
                    onChange={(e) => {setInquiryCompany(e.target.value);setRequestId("");}}
                    placeholder="e.g., CloudTech Labs"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary transition-colors font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiryRole" className="block text-xs font-mono text-text-secondary mb-1">
                  Opportunity Type
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-text-tertiary absolute left-3 top-2.5 pointer-events-none" />
                  <select aria-label="Role type"
                    id="inquiryRole" value={inquiryRole}
                  onChange={(e) => {setInquiryRole(e.target.value);setRequestId("");}}
                    className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary transition-colors font-sans appearance-none cursor-pointer"
                  >
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-text-tertiary absolute right-3 top-2.5 pointer-events-none" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="inquiryMessage" className="block text-xs font-mono text-text-secondary mb-1">
                Your Message <span className="text-primary">*</span>
              </label>
              <textarea
                required
                rows={3}
                maxLength={4000} minLength={10} id="inquiryMessage" value={inquiryMessage}
                onChange={(e) => {setInquiryMessage(e.target.value);setRequestId("");}}
                placeholder="Discuss an open role, internship opportunity, or technical question..."
                className="w-full p-3 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary transition-colors font-sans resize-none placeholder:text-text-muted"
              />
            </div>

            {communityV2 && <ContactVerification onVerify={setCaptcha} attempt={captchaAttempt} />}
            <div className="flex flex-wrap items-center gap-3 justify-between pt-1">
              <button
                type="submit"
                disabled={inquirySubmitting || (communityV2 && !captcha)}
                className="px-6 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary via-indigo-600 to-accent-violet shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 text-xs disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{inquirySubmitting ? "Sending..." : "Send inquiry"}</span>
              </button>

              <AnimatePresence>
                {inquiryError && <p role="alert">{inquiryError}</p>}
                {inquirySent && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span role="status">Inquiry saved. Email delivery is not confirmed.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      )}

      {/* ── TAB 2: 1-CLICK SKILL ENDORSEMENTS ── */}
      {activeTab === "endorsements" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-text-primary">
                1-Click Peer &amp; Recruiter Skill Endorsements
              </h4>
              <p className="text-xs text-text-tertiary">
                {communityV2 ? "Endorse a skill with your account. Counts are shared across visitors." : "Select skills you found useful. These choices are saved on this device."}
              </p>
            </div>
            <span className="text-xs font-mono text-secondary bg-secondary/10 border border-secondary/20 px-3 py-1 rounded-full">
              {communityV2 ? "Shared endorsements" : "Device preferences"}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {Object.entries(endorsements).map(([key, item]) => {
              const isEndorsed = !!userEndorsed[key];
              return (
                <motion.button
                  key={key}
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={isEndorsed} onClick={() => handleEndorseSkill(key)}
                  type="button"
                  disabled={communityPending}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between space-y-3 cursor-pointer ${
                    isEndorsed
                      ? "border-primary bg-primary/15 shadow-md shadow-primary/10"
                      : "border-border/80 bg-card-bg hover:border-primary/40 hover:bg-card-bg-hover"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-card-bg border border-border text-text-tertiary">
                      {item.category}
                    </span>
                  </div>

                  <div>
                    <h5 className="font-bold text-xs text-text-primary">{item.label}</h5>
                    <div className="mt-1 flex items-center justify-between text-xs font-mono">
                      <span className="text-primary font-bold">{communityV2 ? sharedLoaded ? `${item.count} endorsements` : "Count unavailable" : isEndorsed ? "Selected on this device" : "Not selected"}</span>
                      <span
                        className={`text-[11px] font-semibold flex items-center gap-1 ${
                          isEndorsed ? "text-emerald-400" : "text-text-tertiary hover:text-primary"
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        {isEndorsed ? "Endorsed" : "+1 Endorse"}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* ── TAB 3: PUBLIC GUESTBOOK & ENDORSEMENTS ── */}
      {activeTab === "guestbook" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Sign Guestbook Mini Form */}
          <form
            onSubmit={handleGuestbookSubmit}
            className="p-4 rounded-2xl bg-section-alt border border-border/80 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-primary flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                Sign the Engineering Guestbook
              </span>
              <AnimatePresence>
                {guestError && <p role="alert">{guestError}</p>}
                {gbSuccess && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-emerald-400 font-mono flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span role="status">{communityV2 ? "Entry saved for review." : "Entry saved."}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                maxLength={80} aria-label="Guestbook name" value={gbName}
                onChange={(e) => setGbName(e.target.value)}
                placeholder="Your Name (or @handle)"
                className="w-full px-3 py-2.5 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary font-sans min-h-[40px]"
              />

              <input
                type="text"
                maxLength={80} aria-label="Guestbook role" value={gbRole}
                onChange={(e) => setGbRole(e.target.value)}
                placeholder="Role (e.g., Recruiter, Senior DevOps, Peer)"
                className="w-full px-3 py-2.5 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary font-sans min-h-[40px]"
              />

              <button
                type="submit"
                disabled={gbSubmitting}
                className="px-4 py-2.5 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer min-h-[40px] active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{gbSubmitting ? "Signing..." : "Sign Guestbook"}</span>
              </button>
            </div>

            <textarea
              required
              minLength={10}
              maxLength={1000}
              rows={2}
              aria-label="Guestbook message" value={gbMessage}
              onChange={(e) => setGbMessage(e.target.value)}
              placeholder="Drop a quick endorsement about my portfolio, architecture, or pipelines..."
              className="w-full p-2.5 text-xs rounded-xl bg-background border border-border focus:border-primary focus:outline-none text-text-primary font-sans resize-none"
            />
          </form>

          {/* Guestbook Entries Stream */}
          {communityV2 && <CommunityEntries />}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {guestbookEntries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 rounded-xl bg-card-bg border border-border/80 flex flex-col justify-between space-y-2 shadow-sm"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-text-primary truncate">
                      {entry.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-section-alt border border-border text-text-tertiary">
                      {entry.role}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                    &quot;{entry.message}&quot;
                  </p>
                </div>

                <div className="text-[10px] font-mono text-text-tertiary pt-1 border-t border-border/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{entry.timestamp}</span>
                    <span className="text-emerald-400 font-semibold">• Guestbook</span>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── TAB 4: 6 EXPANDED & CLEAR DEVOPS ROADMAP LABS ── */}
      {activeTab === "poll" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-text-primary">
                Which Cloud &amp; DevOps Lab Should I Build Next?
              </h4>
              <p className="text-xs text-text-tertiary">
                Choose a topic for a future lab.
              </p>
            </div>
            <span className="text-xs font-mono text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              {communityV2 ? "Shared votes" : "Your choice on this device"}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
            {POLL_OPTIONS.map((opt) => {
              const count = pollVotes[opt.id] || 0;
              const percentage = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
              const isSelected = userVotedOption === opt.id;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={communityPending}
                  aria-pressed={isSelected} onClick={() => handleVote(opt.id)}
                  className={`relative p-4 rounded-2xl border text-left transition-all duration-200 overflow-hidden group cursor-pointer flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                      : "border-border/80 bg-card-bg hover:border-primary/40 hover:bg-card-bg-hover"
                  }`}
                >
                  {/* Progress Bar Background */}
                  <div
                    className="absolute inset-y-0 left-0 bg-primary/10 transition-all duration-500 pointer-events-none"
                    style={{ width: `${percentage}%` }}
                  />

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-card-bg border border-border text-text-tertiary">
                        {opt.badge}
                      </span>
                      <span className="text-xs font-mono font-bold text-primary">
                        {communityV2 ? sharedLoaded ? `${percentage}% (${count})` : "—" : isSelected ? "Selected" : "Choose"}
                      </span>
                    </div>

                    <div className="font-bold text-xs md:text-sm text-text-primary group-hover:text-primary transition-colors flex items-center justify-between">
                      <span>{opt.title}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
                    </div>

                    <p className="text-[11px] text-text-tertiary leading-relaxed">
                      {opt.detail}
                    </p>
                  </div>

                  <div className="relative z-10 pt-2 border-t border-border/50 flex items-center justify-between text-[10px] font-mono text-text-tertiary">
                    <span>{opt.tools}</span>
                    <span className="text-primary font-semibold flex items-center gap-0.5">
                      Vote <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
