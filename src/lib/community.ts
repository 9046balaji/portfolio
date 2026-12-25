// This model is an isolated-development proposal until the owner approves it.
export const communityV2 = process.env.NEXT_PUBLIC_COMMUNITY_V2 === "true";

export async function communitySnapshot() {
  const {getSupabase} = await import("./supabase");
  const db = getSupabase();
  if (!db || !communityV2) throw new Error("Shared community is unavailable.");
  const [counts, entries, session] = await Promise.all([
    db.from("community_counts").select("kind,subject,value,count").abortSignal(AbortSignal.timeout(12000)),
    db.from("community_public_guestbook").select("id,name,role_badge,message,created_at").order("created_at", {ascending:false}).limit(10).abortSignal(AbortSignal.timeout(12000)),
    db.auth.getSession(),
  ]);
  if (counts.error || entries.error || session.error) throw new Error("Could not load shared community.");
  const mine = session.data.session
    ? await db.from("community_feedback").select("kind,subject,value").abortSignal(AbortSignal.timeout(12000))
    : {data:[], error:null};
  if (mine.error) throw mine.error;
  return {counts:counts.data ?? [], entries:entries.data ?? [], mine:mine.data ?? [], signedIn:!!session.data.session};
}

export async function saveCommunityFeedback(kind: string, subject: string, value: string, remove = false) {
  const {getSupabase} = await import("./supabase");
  const db = getSupabase();
  if (!db || !communityV2) throw new Error("Shared community is unavailable.");
  const {data, error} = await db.auth.getSession();
  if (error || !data.session) throw new Error("Sign in to save shared feedback.");
  // The database enforces ownership, values, duplicates and rate limits.
  const request = remove
    ? db.from("community_feedback").delete().eq("kind",kind).eq("subject",subject).eq("user_id",data.session.user.id)
    : db.from("community_feedback").upsert({user_id:data.session.user.id,kind,subject,value}, {onConflict:"user_id,kind,subject"});
  const result = await request.abortSignal(AbortSignal.timeout(12000));
  if (result.error) throw new Error("Could not save feedback. Please retry later.");
}

export async function saveInquiry(payload: Record<string,string>, id: string, captcha: string, website = ""): Promise<{stored: boolean; emailed: boolean}> {
  const {getSupabase} = await import("./supabase");
  const db = getSupabase();
  if (!db) throw new Error("Contact is unavailable.");
  if (communityV2) {
    const {data,error} = await db.functions.invoke("contact", {body:{...payload,id,captcha,website}, signal:AbortSignal.timeout(12000)});
    if (error || !data?.stored) throw new Error("Could not confirm storage.");
    return {stored: true, emailed: Boolean(data.emailed)};
  } else {
    // Keep the existing production contract until v2 is explicitly approved.
    const {error} = await db.from("recruiter_inquiries").insert(payload).abortSignal(AbortSignal.timeout(12000));
    if (error) throw error;
    return {stored: true, emailed: false};
  }
}
