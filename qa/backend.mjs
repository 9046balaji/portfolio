import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {contactHandler} from '../supabase/functions/contact/handler.mjs';

mkdirSync('evidence',{recursive:true});
const config = JSON.parse(readFileSync(process.env.LOCAL_SUPABASE_CONFIG || 'evidence/local-backend-config.json','utf8').replace(/^\uFEFF/,''));
const base = config.API_URL || config.api_url;
assert(['127.0.0.1','localhost'].includes(new URL(base).hostname),'Tests require an isolated loopback Supabase');
const anon = config.ANON_KEY || config.anon_key;
const service = config.SERVICE_ROLE_KEY || config.service_role_key;
assert(anon && service,'Local keys are required');
const results=[];
const inquiryEmail=`qa-${crypto.randomUUID()}@example.test`;
async function check(name,fn) {
  try {await fn();results.push({name,status:'PASS'});} catch(error) {results.push({name,status:'FAIL',error:String(error)});}
}
async function api(path,{token=anon,method='GET',body,headers={}}={}) {
  const response=await fetch(base+path,{method,headers:{apikey:anon,Authorization:'Bearer '+token,'Content-Type':'application/json',...headers},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(12000)});
  return {status:response.status,ok:response.ok,data:await response.json().catch(()=>null)};
}
const users=[];
async function user() {
  const email=`portfolio-${crypto.randomUUID()}@example.test`, password=crypto.randomUUID()+'aA1!';
  const created=await api('/auth/v1/admin/users',{token:service,method:'POST',body:{email,password,email_confirm:true}});
  assert.equal(created.status,200);users.push(created.data.id);
  const login=await api('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
  assert.equal(login.status,200);
  return {id:login.data.user.id,token:login.data.access_token,email,password};
}
let a,b;
try {
  a=await user();b=await user();
  const feedback={user_id:a.id,kind:'rating',subject:'aura-bank',value:'4'};
  await check('Anonymous contributions and private reads denied',async()=>{
    assert(!(await api('/rest/v1/community_feedback',{method:'POST',body:feedback})).ok);
    assert(!(await api('/rest/v1/community_inquiries')).ok);
    assert(!(await api('/rest/v1/community_feedback')).ok);
  });
  await check('Authenticated contribution persists across sign-ins',async()=>{
    assert.equal((await api('/rest/v1/community_feedback',{token:a.token,method:'POST',body:feedback})).status,201);
    const login=await api('/auth/v1/token?grant_type=password',{method:'POST',body:{email:a.email,password:a.password}});
    const rows=await api('/rest/v1/community_feedback?subject=eq.aura-bank',{token:login.data.access_token});
    assert.equal(rows.data[0].value,'4');
  });
  await check('Identity spoof and cross-user modification denied',async()=>{
    assert(!(await api('/rest/v1/community_feedback',{token:b.token,method:'POST',body:feedback})).ok);
    const edit=await api('/rest/v1/community_feedback?user_id=eq.'+a.id,{token:b.token,method:'PATCH',body:{value:'1'},headers:{Prefer:'return=representation'}});
    assert.equal(edit.status,200);assert.deepEqual(edit.data,[]);
    const deletion=await api('/rest/v1/community_feedback?user_id=eq.'+a.id,{token:b.token,method:'DELETE',headers:{Prefer:'return=representation'}});
    assert.deepEqual(deletion.data,[]);
    assert.equal((await api('/rest/v1/community_feedback',{token:a.token})).data[0].value,'4');
  });
  await check('Duplicate ratings rejected; public aggregate contains no identity',async()=>{
    assert.equal((await api('/rest/v1/community_feedback',{token:a.token,method:'POST',body:feedback})).status,409);
    const counts=await api('/rest/v1/community_counts?subject=eq.aura-bank');
    assert.equal(counts.data[0].count,1);assert(!JSON.stringify(counts.data).includes(a.id));
  });
  await check('Concurrent duplicate reactions produce one row',async()=>{
    const votes=await Promise.all(Array.from({length:8},()=>api('/rest/v1/community_feedback',{token:b.token,method:'POST',body:{user_id:b.id,kind:'reaction',subject:'aura-bank:rocket',value:'1'}})));
    assert.equal(votes.filter(v=>v.status===201).length,1);
    assert.equal(votes.filter(v=>v.status===409).length,7);
  });
  await check('Malformed subjects and values rejected by database',async()=>{
    for(const body of [{...feedback,value:'6'},{...feedback,kind:'poll',subject:'roadmap',value:'injected'},{...feedback,kind:'reaction',subject:'unknown:rocket',value:'1'}]) {
      const result=await api('/rest/v1/community_feedback',{token:a.token,method:'POST',body});
      assert.equal(result.status,400);
    }
  });
  await check('Poll choice changes atomically and stays unique per account',async()=>{
    for(const value of ['eks-karpenter','argocd-gitops']) assert((await api('/rest/v1/community_feedback?on_conflict=user_id,kind,subject',{token:a.token,method:'POST',body:{user_id:a.id,kind:'poll',subject:'roadmap',value},headers:{Prefer:'resolution=merge-duplicates'}})).ok);
    const own=await api('/rest/v1/community_feedback?kind=eq.poll',{token:a.token});
    assert.equal(own.data.length,1);assert.equal(own.data[0].value,'argocd-gitops');
  });
  await check('Guestbook pending, protected approval and owner deletion',async()=>{
    const message={name:'Local QA',role_badge:'Test visitor',message:'Controlled local guestbook entry.'};
    assert.equal((await api('/rest/v1/community_guestbook',{token:a.token,method:'POST',body:message})).status,201);
    assert.equal((await api('/rest/v1/community_public_guestbook')).data.length,0);
    assert(!(await api('/rest/v1/community_guestbook',{token:a.token,method:'POST',body:{...message,approved:true}})).ok);
    const mine=await api('/rest/v1/community_guestbook',{token:a.token});
    assert.equal(mine.data.length,1);
    assert.equal((await api('/rest/v1/community_guestbook',{token:b.token})).data.length,0);
    const id=mine.data[0].id;
    assert(!(await api('/rest/v1/community_guestbook?id=eq.'+id,{token:a.token,method:'PATCH',body:{approved:true}})).ok);
    assert((await api('/rest/v1/community_guestbook?id=eq.'+id,{token:service,method:'PATCH',body:{approved:true}})).ok);
    assert.equal((await api('/rest/v1/community_public_guestbook')).data.length,1);
    assert((await api('/rest/v1/community_guestbook?id=eq.'+id,{token:a.token,method:'DELETE'})).ok);
  });
  await check('Concurrent guestbook rate limiting permits only three per hour',async()=>{
    const submissions=await Promise.all(Array.from({length:7},()=>api('/rest/v1/community_guestbook',{token:b.token,method:'POST',body:{name:'QA',role_badge:'Test',message:'Controlled concurrency test.'}})));
    assert.equal(submissions.filter(s=>s.status===201).length,3);
    assert.equal(submissions.filter(s=>!s.ok).length,4);
  });
  await check('Feedback rate limit includes repeated updates',async()=>{
    let limited=false;
    for(let i=0;i<35;i++) {
      const result=await api('/rest/v1/community_feedback?on_conflict=user_id,kind,subject',{token:a.token,method:'POST',body:feedback,headers:{Prefer:'resolution=merge-duplicates'}});
      if(!result.ok) {assert.equal(result.data.code,'P0001');limited=true;break;}
    }
    assert(limited);
  });
  await check('Anonymous clients cannot call contact limiter or insert inquiries',async()=>{
    assert(!(await api('/rest/v1/rpc/contact_rate',{method:'POST',body:{p_key:'a'.repeat(64)}})).ok);
    assert(!(await api('/rest/v1/community_inquiries',{method:'POST',body:{id:crypto.randomUUID()}})).ok);
  });
  const env={SUPABASE_URL:base,SUPABASE_SERVICE_ROLE_KEY:service,TURNSTILE_SECRET_KEY:'local-test-only',ALLOWED_ORIGINS:'http://127.0.0.1:4173',TRUSTED_IP_HEADER:'x-real-ip'};
  let captcha='valid',restFailure=false;
  const handler=contactHandler(env,async(input,options)=>{
    if(String(input).includes('siteverify')) return new Response(JSON.stringify({success:captcha==='valid',hostname:'127.0.0.1',action:'portfolio-contact'}),{headers:{'Content-Type':'application/json'}});
    if(restFailure) throw new Error('Controlled network failure');
    return fetch(input,options);
  });
  const payload={id:crypto.randomUUID(),name:'Local QA',email:inquiryEmail,company:'QA',role_type:'Local test',message:'Controlled local inquiry for testing.',captcha:'local-test-proof'};
  const testIp='fd00:'+crypto.randomUUID().slice(0,4)+':'+crypto.randomUUID().slice(0,4)+'::1';
  function request(body=payload,headers={}) {return new Request('http://127.0.0.1/contact',{method:'POST',headers:{origin:env.ALLOWED_ORIGINS,'Content-Type':'application/json','x-real-ip':testIp,...headers},body:JSON.stringify(body)});}
  await check('Contact handler rejects malformed, cross-origin and failed CAPTCHA',async()=>{
    assert.equal((await handler(request({...payload,email:'invalid'}))).status,400);
    assert.equal((await handler(request(payload,{origin:'https://unapproved.example'}))).status,403);
    assert.equal((await handler(request({...payload,message:'x'.repeat(20000)}))).status,413);
    captcha='invalid';assert.equal((await handler(request())).status,400);captcha='valid';
  });
  await check('Contact handler fails closed on missing trusted IP and network failure',async()=>{
    const missing=request();missing.headers.delete('x-real-ip');assert.equal((await handler(missing)).status,503);
    restFailure=true;assert.equal((await handler(request())).status,503);restFailure=false;
  });
  await check('Contact storage receipt and idempotent retry; no email claim',async()=>{
    const first=await handler(request());assert.equal(first.status,201);assert.deepEqual(await first.json(),{stored:true,emailed:false});
    assert.equal((await handler(request())).status,201);
    const stored=await api('/rest/v1/community_inquiries?id=eq.'+payload.id,{token:service});
    assert.equal(stored.data.length,1);assert.equal(stored.data[0].message,payload.message);assert.equal(stored.data[0].delivery_status,'stored');
  });
  await check('Contact rate limit rejects excessive submissions',async()=>{
    assert.equal((await handler(request({...payload,id:crypto.randomUUID()}))).status,201);
    assert.equal((await handler(request({...payload,id:crypto.randomUUID()}))).status,429);
  });
} finally {
  // Remove only synthetic test accounts and inquiries created in this run.
  for (const id of users) await api('/auth/v1/admin/users/'+id,{token:service,method:'DELETE'});
  // Inquiries contain only controlled example.test data in a loopback environment.
  if (users.length) await api('/rest/v1/community_inquiries?email=eq.'+encodeURIComponent(inquiryEmail),{token:service,method:'DELETE'}).catch(()=>{
    results.push({name:'Synthetic inquiry cleanup',status:'FAIL',error:'Local backend unavailable during cleanup'});
  });
  writeFileSync('evidence/readiness-backend.json',JSON.stringify({environment:'local Supabase Auth + PostgREST + PostgreSQL; CAPTCHA verification mocked; no email transport',complete:results.length>=15,results},null,2));
}
console.log(JSON.stringify({passed:results.filter(r=>r.status==='PASS').length,failed:results.filter(r=>r.status==='FAIL')},null,2));
if(results.some(r=>r.status==='FAIL')) process.exitCode=1;
