"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Star } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { PROJECT_IDS } from "@/lib/projects";
import { communityV2, communitySnapshot, saveCommunityFeedback } from "@/lib/community";

const REACTION_CONFIG = [
  { type: "rocket", emoji: "🚀", label: "Shipped" },
  { type: "fire", emoji: "🔥", label: "Fire Stack" },
  { type: "bulb", emoji: "💡", label: "Clean Arch" },
  { type: "docker", emoji: "🐳", label: "DevOps" },
  { type: "heart", emoji: "❤️", label: "Kudos" },
] as const;

// ── Unique Visitor ID Generator ──
function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("portfolio_visitor_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("portfolio_visitor_id", id);
  }
  return id;
}

interface ProjectStatsProps {
  /** Must match a key in PROJECT_IDS (e.g. "aura-bank") */
  slug: string;
}

export default function ProjectStats({ slug }: ProjectStatsProps) {
  const projectId = PROJECT_IDS[slug];
  const [views, setViews] = useState<number | null>(null);
  const [ratings, setRatings] = useState({ count: 0, total: 0 });
  const [userRating, setUserRating] = useState<number | null>(null);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [reactions, setReactions] = useState<Record<string, number>>({});
  const [userReactions, setUserReactions] = useState<Record<string, boolean>>({});
  const [pending, setPending] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    let generation = 0;
    async function load() {
      const current = ++generation;
      if (communityV2) {
        try {
          const snapshot = await communitySnapshot();
          if (!active || current !== generation) return;
          const scores = { count: 0, total: 0 };
          const counts: Record<string,number> = {};
          for (const row of snapshot.counts) {
            if (row.kind === "rating" && row.subject === slug) {
              scores.count += row.count;
              scores.total += row.count * Number(row.value);
            }
            if (row.kind === "reaction" && row.subject.startsWith(slug+":")) counts[row.subject.slice(slug.length+1)] = row.count;
          }
          setRatings(scores); setReactions(counts);
          setLoaded(true);
          const score = snapshot.mine.find(row=>row.kind === "rating" && row.subject === slug);
          setUserRating(score ? Number(score.value) : null);
          setUserReactions(Object.fromEntries(snapshot.mine.filter(row=>row.kind === "reaction" && row.subject.startsWith(slug+":")).map(row=>[row.subject.slice(slug.length+1),true])));
        } catch { if (active && current === generation) setFeedback("Shared feedback could not load. Please try later."); }
        return;
      }
      const db = getSupabase();
      if (!db || !projectId) {if (active) setFeedback("Shared feedback is unavailable. Please try later.");return;}
      const [visits, scores, votes] = await Promise.all([
        db.from("project_views").select("id", {count:"exact",head:true}).eq("project_id",projectId).abortSignal(AbortSignal.timeout(12000)),
        db.from("project_ratings").select("rating").eq("project_id",projectId).abortSignal(AbortSignal.timeout(12000)),
        db.from("project_reactions").select("reaction_type").eq("project_id",projectId).abortSignal(AbortSignal.timeout(12000))
      ]);
      if (!active || current !== generation) return;
      if (visits.error || scores.error || votes.error) {
        setFeedback("Shared feedback could not load. Please try later.");
        return;
      }
      setViews(visits.count);
      setRatings({count:scores.data?.length ?? 0,total:scores.data?.reduce((total,row)=>total+row.rating,0) ?? 0});
      const counts: Record<string,number> = {};
      for (const row of votes.data ?? []) {
        counts[row.reaction_type] = (counts[row.reaction_type] ?? 0) + 1;
      }
      setReactions(counts);
      setLoaded(true);
    }
    const refresh = () => {
      if (document.visibilityState === "visible") void load().catch(()=>{if (active) setFeedback("Shared feedback could not load. Please try later.");});
    };
    refresh();
    const timer = communityV2 ? window.setInterval(refresh,15000) : undefined;
    window.addEventListener("focus",refresh);
    window.addEventListener("community-changed",refresh);
    return () => { active = false; clearInterval(timer); window.removeEventListener("focus",refresh); window.removeEventListener("community-changed",refresh); };
  }, [projectId,slug]);

  async function submit(value: number | string) {
    if (pending) return;
    setPending(true);
    setFeedback("");
    try {
      if (communityV2) {
        const removing = typeof value === "string" && !!userReactions[value];
        await saveCommunityFeedback(typeof value === "number" ? "rating" : "reaction",typeof value === "number" ? slug : slug+":"+value,String(typeof value === "number" ? value : 1),removing);
        window.dispatchEvent(new Event("community-changed"));
        setFeedback(removing ? "Reaction removed." : "Feedback saved.");
        return;
      }
      const db = getSupabase();
      if (!db) throw new Error("Unavailable");
      const visitor = { project_id: projectId, visitor_hash: getVisitorId() };
      const request = typeof value === "number"
        ? db.from("project_ratings").insert({...visitor, rating:value})
        : db.from("project_reactions").insert({...visitor, reaction_type:value});
      const {error} = await request.abortSignal(AbortSignal.timeout(12000));
      if (error?.code === "23505") {
        setFeedback("Already submitted from this browser.");
        return;
      }
      if (error) throw error;
      if (typeof value === "number") {
        setUserRating(value);
        setRatings(current => ({count:current.count+1,total:current.total+value}));
      } else {
        setUserReactions(current => ({...current,[value]:true}));
        setReactions(current => ({...current,[value]:(current[value] ?? 0)+1}));
      }
      setFeedback("Feedback saved.");
    } catch (error) {
      setFeedback(communityV2 && error instanceof Error ? error.message : "Could not confirm feedback. Please try again later.");
    } finally {
      setPending(false);
    }
  }

  return (
    <motion.div
      role="group" aria-label="Project feedback"
      className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-3.5 sm:px-4 rounded-2xl bg-card-bg/90 border border-border/80 backdrop-blur-md shadow-sm"
    >
      {/* Left: View Counter & Star Rating */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
        {/* View Counter */}
        {!communityV2 && <div className="flex items-center gap-1.5 sm:gap-2 text-text-tertiary text-xs md:text-sm font-mono">
          <Eye className="w-4 h-4 text-primary shrink-0" />
          <span>
            <strong className="text-text-primary font-bold">{views?.toLocaleString() ?? "—"}</strong> views
          </span>
        </div>}

        <span className="text-border hidden sm:inline">•</span>

        {/* Star Rating Interactive Group */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5" onMouseLeave={() => setHoveredStar(0)}>
            {[1, 2, 3, 4, 5].map((star) => {
              const isFilled =
                hoveredStar >= star || (!hoveredStar && (userRating ?? 0) >= star);
              return (
                <button
                  key={star}
                  type="button"
                  disabled={pending || (!communityV2 && userRating !== null)} onClick={() => submit(star)}
                  aria-pressed={userRating === star}
                  onMouseEnter={() => setHoveredStar(star)}
                  className={`transition-all duration-150 p-1 sm:p-0.5 rounded focus:outline-none min-w-[28px] min-h-[28px] flex items-center justify-center ${
                    isFilled
                      ? "text-amber-400 scale-110"
                      : "text-text-muted/40 hover:text-amber-400/60"
                  } hover:scale-125 transform active:scale-95`}
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                  title={`Rate ${star} star${star > 1 ? "s" : ""}`}
                >
                  <Star
                    className="w-4 h-4 md:w-4.5 md:h-4.5"
                    fill={isFilled ? "currentColor" : "none"}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs md:text-sm font-mono text-text-secondary">
            <strong className="text-text-primary font-bold">{ratings.count ? (ratings.total/ratings.count).toFixed(1) : "—"}</strong>{" "}
            <span className="text-text-tertiary">({loaded ? ratings.count : "—"})</span>
          </span>
        </div>
      </div>

      {/* Right: 1-Click Emoji Reactions Pill Group */}
      <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
        {REACTION_CONFIG.map((item) => {
          const count = reactions[item.type] || 0;
          const isSelected = !!userReactions[item.type];
          return (
            <motion.button
              key={item.type}
              whileTap={{ scale: 1.15 }}
              disabled={pending || (!communityV2 && isSelected)} aria-pressed={isSelected} aria-label={`${item.label} ${loaded ? count : "count unavailable"}`} onClick={() => submit(item.type)}
              type="button"
              title={`${item.label} (${loaded ? count : "count unavailable"})`}
              className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-xs font-mono transition-all duration-200 border min-h-[30px] ${
                isSelected
                  ? "bg-primary/15 border-primary/40 text-primary font-bold shadow-sm"
                  : "bg-card-bg/60 border-border/70 text-text-secondary hover:border-primary/30 hover:bg-card-bg-hover"
              }`}
            >
              <span aria-hidden="true" className="text-sm">{item.emoji}</span>
              <span className="text-[10px] sm:text-[11px]">{loaded ? count : "—"}</span>
            </motion.button>
          );
        })}
      </div>

      <span role="status" className={feedback ? "w-full text-xs text-text-secondary" : "sr-only"}>{feedback}</span>
    </motion.div>
  );
}
