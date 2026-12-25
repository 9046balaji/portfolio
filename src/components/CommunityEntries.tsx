"use client";

import { useEffect, useState } from "react";

type Entry = {id:number;name:string;message:string;approved:boolean};

export default function CommunityEntries() {
  const [entries,setEntries] = useState<Entry[]>([]);
  const [pending,setPending] = useState<number | null>(null);
  const [status,setStatus] = useState("");
  useEffect(()=>{
    let active = true;
    let generation = 0;
    async function load() {
      const current = ++generation;
      try {
        const {getSupabase} = await import("@/lib/supabase");
        const db = getSupabase();
        if (!db) return;
        const {data,error} = await db.auth.getSession();
        if (error) throw error;
        if (!data.session) {if (active && current === generation) setEntries([]);return;}
        const result = await db.from("community_guestbook").select("id,name,message,approved").order("created_at",{ascending:false}).limit(10).abortSignal(AbortSignal.timeout(12000));
        if (result.error) throw result.error;
        if (active && current === generation) setEntries(result.data ?? []);
      } catch {if (active && current === generation) setStatus("Your entries could not load. Please try later.");}
    }
    const refresh = () => {void load();};
    refresh();window.addEventListener("community-changed",refresh);
    return () => {active = false;window.removeEventListener("community-changed",refresh);};
  },[]);
  if (!entries.length && !status) return null;
  return <div className="space-y-3">
    <h4 className="text-sm font-semibold text-text-primary">Your recent guestbook entries</h4>
    {entries.map(entry=><div key={entry.id} className="rounded-xl border border-border p-3 space-y-2 text-sm">
      <p className="text-text-secondary whitespace-pre-wrap break-words">{entry.message}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-text-tertiary">{entry.approved ? "Published" : "Waiting for review"}</span>
        <button type="button" disabled={pending !== null} className="rounded-lg border border-border px-3 py-2 text-xs disabled:opacity-50" onClick={async()=>{
          if (pending !== null) return;
          setPending(entry.id);setStatus("");
          try {
            const {getSupabase} = await import("@/lib/supabase");
            const db = getSupabase();
            if (!db) throw new Error();
            const {data,error} = await db.from("community_guestbook").delete().eq("id",entry.id).select("id").abortSignal(AbortSignal.timeout(12000));
            if (error || data?.length !== 1) throw new Error();
            setEntries(current=>current.filter(row=>row.id!==entry.id));
            setStatus("Entry removed.");window.dispatchEvent(new Event("community-changed"));
          } catch {setStatus("Could not confirm removal. Refresh your entries before retrying.");} finally {setPending(null);}
        }}>{pending === entry.id ? "Removing…" : "Remove my entry"}</button>
      </div>
    </div>)}
    <p role="status" className="text-sm text-text-secondary">{status}</p>
  </div>;
}
