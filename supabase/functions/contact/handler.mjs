// Dependency-free handler shared by Deno Edge and Node's local integration tests.
// Stores inquiries in community_inquiries and optionally sends email via Resend
// when RESEND_API_KEY, CONTACT_EMAIL_FROM, and CONTACT_EMAIL_TO are configured.
const ALLOWED_TRUSTED_IP_HEADERS = new Set(['cf-connecting-ip', 'x-real-ip']);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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

      // Use only an explicitly configured platform-overwritten IP header; never trust x-forwarded-for.
      // Fail closed if unset or absent.
      const trustedHeader = ALLOWED_TRUSTED_IP_HEADERS.has(env.TRUSTED_IP_HEADER) ? env.TRUSTED_IP_HEADER : null;
      const ip = trustedHeader ? request.headers.get(trustedHeader)?.trim() : null;

      const verifyParams = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: input.captcha,
        idempotency_key: input.id,
      });
      if (ip) verifyParams.set('remoteip', ip);

      const verify = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', body: verifyParams, signal: AbortSignal.timeout(8000),
      });
      const proof = await verify.json();
      if (!verify.ok || !proof.success || proof.action !== 'portfolio-contact' || !allowed.some(url => new URL(url).hostname === proof.hostname)) return reply(400, {error: 'Verification failed; please retry'});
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

      // Optional transactional email via Resend REST API (never fails an already-stored inquiry).
      let emailed = false;
      if (env.RESEND_API_KEY && env.CONTACT_EMAIL_FROM && env.CONTACT_EMAIL_TO) {
        const safeSubject = `[Portfolio] ${payload.role_type} inquiry from ${payload.name}`.replace(/[\r\n]+/g, ' ').slice(0, 180);
        try {
          const emailRes = await fetcher('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: 'Bearer ' + env.RESEND_API_KEY,
              'Content-Type': 'application/json',
              'Idempotency-Key': input.id,
            },
            body: JSON.stringify({
              from: env.CONTACT_EMAIL_FROM,
              to: [env.CONTACT_EMAIL_TO],
              reply_to: payload.email,
              subject: safeSubject,
              html: [
                `<h2>New Portfolio Inquiry</h2>`,
                `<p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>`,
                `<p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>`,
                `<p><strong>Company:</strong> ${escapeHtml(payload.company || 'Not specified')}</p>`,
                `<p><strong>Role type:</strong> ${escapeHtml(payload.role_type)}</p>`,
                `<p><strong>Message:</strong></p>`,
                `<pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(payload.message)}</pre>`,
                `<p style="color:#666;font-size:12px">Inquiry ID: ${escapeHtml(input.id)}</p>`,
              ].join('\n'),
              text: `New Portfolio Inquiry\n\nName: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || 'Not specified'}\nRole type: ${payload.role_type}\n\n${payload.message}\n\nInquiry ID: ${input.id}`,
            }),
            signal: AbortSignal.timeout(8000),
          });
          emailed = emailRes.ok;
        } catch {
          emailed = false;
        }
        await fetcher(`${env.SUPABASE_URL}/rest/v1/community_inquiries?id=eq.${encodeURIComponent(input.id)}`, {
          method: 'PATCH',
          headers: {...serviceHeaders, Prefer: 'return=minimal'},
          body: JSON.stringify({delivery_status: emailed ? 'emailed' : 'failed'}),
          signal: AbortSignal.timeout(8000),
        }).catch(() => {});
      }

      return reply(201, {stored:true, emailed});
    } catch {
      return reply(503, {error: 'Could not confirm storage. Please retry or email directly.'});
    }
  };
}
