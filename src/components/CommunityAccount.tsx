"use client";

import { useEffect, useState } from "react";
import { communityV2 } from "@/lib/community";

export default function CommunityAccount() {
  const [signedIn,setSignedIn] = useState(false);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [pending,setPending] = useState(false);
  const [status,setStatus] = useState("");
  useEffect(() => {
    if (!communityV2) return;
    let active = true;
    let cleanup = () => {};
    void import("@/lib/supabase").then(({getSupabase}) => {
      const db = getSupabase();
      if (!active || !db) return;
      const {data} = db.auth.onAuthStateChange((_event,session) => {
        setSignedIn(!!session);
        window.dispatchEvent(new Event("community-changed"));
      });
      cleanup = () => data.subscription.unsubscribe();
    });
    return () => {active = false; cleanup();};
  },[]);
  if (!communityV2) return null;
  return <div className="rounded-xl border border-border p-4 space-y-3">
    <p className="text-sm text-text-secondary">Shared votes and guestbook entries require an account. Guestbook entries appear publicly after review.</p>
    {signedIn ? <button type="button" disabled={pending} className="rounded-lg border border-border px-3 py-2 text-sm" onClick={async () => {
      setPending(true);
      try {
        const {getSupabase} = await import("@/lib/supabase");
        const db = getSupabase();
        if (!db) throw new Error();
        const result = await db.auth.signOut();
        if (result.error) throw result.error;
        setStatus("Signed out.");
      } catch {setStatus("Could not sign out. Please retry.");} finally {setPending(false);}
    }}>Sign out of community</button> : <form className="flex flex-wrap gap-3" onSubmit={async event => {
      event.preventDefault();
      if (pending) return;
      setPending(true); setStatus("");
      try {
        const {getSupabase} = await import("@/lib/supabase");
        const db = getSupabase();
        if (!db) throw new Error();
        const {error} = await db.auth.signInWithPassword({email,password});
        if (error) throw error;
        setPassword(""); setStatus("Signed in.");
      } catch {setStatus("Could not sign in. Check your account details or try later.");} finally {setPending(false);}
    }}>
      <label className="text-xs text-text-secondary">Account email<input type="email" autoComplete="username" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} className="block rounded-lg border border-border bg-background p-2 text-text-primary" /></label>
      <label className="text-xs text-text-secondary">Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="block rounded-lg border border-border bg-background p-2 text-text-primary" /></label>
      <button disabled={pending} className="rounded-lg border border-border px-3 py-2 text-sm self-end">{pending ? "Signing in…" : "Sign in to community"}</button>
    </form>}
    <p role="status" className="text-sm text-text-secondary">{status}</p>
  </div>;
}
