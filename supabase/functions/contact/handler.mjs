// Dependency-free handler shared by Deno Edge and Node's local integration tests.
// No mail is sent: success confirms storage only.
export function contactHandler(env, fetcher = fetch) {
  return async request => {
    const origin = request.headers.get('origin');
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const headers = { 'Content-Type': 'application/json', 'Vary': 'Origin' };
    if (allowed.includes(origin)) Object.assign(headers, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'content-type, apikey, authorization',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    });
    const reply = (status, body) => new Response(JSON.stringify(body), {status, headers});
    if (!origin || !allowed.includes(origin)) return reply(403, {error: 'Origin not allowed'});
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers});
    if (request.method !== 'POST') return reply(405, {error: 'Use POST'});
    if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY || !env.TURNSTILE_SECRET_KEY) return reply(503, {error: 'Contact is unavailable; please email directly.'});
    try {
      if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, {error: 'JSON required'});
      // Bound the stream as well as Content-Length (which may be absent).
      const reader = request.body?.getReader();
      let bytes = 0, text = '';
      const decoder = new TextDecoder();
      if (!reader) return reply(400, {error: 'Body required'});
      const deadline = AbortSignal.timeout(8000);
      const cancel = () => {void reader.cancel().catch(()=>{});};
      deadline.addEventListener('abort',cancel,{once:true});
      try {
        while (true) {
          const {value, done} = await reader.read();
          if (deadline.aborted) return reply(408, {error: 'Submission timed out. Please retry.'});
          if (done) break;
          bytes += value.byteLength;
          if (bytes > 16000) { await reader.cancel(); return reply(413, {error: 'Message too large'}); }
          text += decoder.decode(value, {stream: true});
        }
      } finally {
        deadline.removeEventListener('abort',cancel);
        reader.releaseLock();
      }
      text += decoder.decode();
      let input;
      try { input = JSON.parse(text); } catch { return reply(400, {error: 'Invalid JSON'}); }
      if (!input || typeof input !== 'object' || Array.isArray(input)) return reply(400, {error: 'Invalid message'});
      const limits = {name: [1,80], email: [3,254], company: [0,120], role_type: [1,100], message: [10,4000]};
      const payload = {};
      for (const [key,[min,max]] of Object.entries(limits)) {
        if (typeof input[key] !== 'string') return reply(400, {error: 'Invalid ' + key});
        payload[key] = input[key].trim();
        if (payload[key].length < min || payload[key].length > max) return reply(400, {error: 'Invalid ' + key});
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(input.id || '') || typeof input.captcha !== 'string' || input.captcha.length > 2048 || !input.captcha) return reply(400, {error: 'Invalid email, request ID or verification'});
      if (input.website) return reply(400, {error: 'Submission rejected'});
      const verify = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', body: new URLSearchParams({secret: env.TURNSTILE_SECRET_KEY, response: input.captcha}), signal: AbortSignal.timeout(8000),
      });
      const proof = await verify.json();
      if (!verify.ok || !proof.success || proof.action !== 'portfolio-contact' || !allowed.some(url => new URL(url).hostname === proof.hostname)) return reply(400, {error: 'Verification failed; please retry'});
      // Use only the platform-injected IP header; never trust x-forwarded-for.
      // If the hosting platform cannot provide a trusted IP, fail closed.
      const ip = env.TRUSTED_IP_HEADER === 'x-real-ip' ? request.headers.get('x-real-ip') : null;
      if (!ip) return reply(503, {error: 'Contact protection unavailable; please email directly.'});
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(env.TURNSTILE_SECRET_KEY + ':' + ip));
      const fingerprint = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
      const serviceHeaders = {apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_ROLE_KEY, 'Content-Type': 'application/json'};
      const rate = await fetcher(env.SUPABASE_URL + '/rest/v1/rpc/contact_rate', {method: 'POST', headers: serviceHeaders, body: JSON.stringify({p_key:fingerprint}), signal: AbortSignal.timeout(8000)});
      if (!rate.ok) {
        const failure = await rate.json().catch(() => ({}));
        return reply(failure.code === 'P0001' ? 429 : 503, {error: 'Submission unavailable; please retry later.'});
      }
      const saved = await fetcher(env.SUPABASE_URL + '/rest/v1/community_inquiries?on_conflict=id', {
        method: 'POST', headers: {...serviceHeaders, Prefer: 'resolution=ignore-duplicates,return=minimal'}, body: JSON.stringify({...payload,id:input.id}), signal: AbortSignal.timeout(8000),
      });
      if (!saved.ok) return reply(503, {error: 'Could not confirm storage. Retry with the same request ID.'});
      return reply(201, {stored:true, emailed:false});
    } catch {
      return reply(503, {error: 'Could not confirm storage. Please retry or email directly.'});
    }
  };
}
