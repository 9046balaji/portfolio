import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _supabase: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (_supabase) return _supabase;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && ["localhost","127.0.0.1","[::1]"].includes(parsed.hostname))) return null;
    // A publishable/anon key is intentional. Refuse accidental privileged keys.
    if (key.startsWith("sb_secret_")) return null;
    const payload = key.split(".")[1];
    if (payload) {
      try { if (JSON.parse(atob(payload.replace(/-/g,"+").replace(/_/g,"/"))).role !== "anon") return null; } catch { return null; }
    }
    _supabase = createClient(url, key);
  } catch {return null;}
  return _supabase;
}
