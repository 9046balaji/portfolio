import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {contactHandler} from '../supabase/functions/contact/handler.mjs';

const origin='http://127.0.0.1:4173';
const env={ALLOWED_ORIGINS:origin,SUPABASE_URL:'http://127.0.0.1:54321',SUPABASE_SERVICE_ROLE_KEY:'local-test-only',TURNSTILE_SECRET_KEY:'local-test-only',TRUSTED_IP_HEADER:'x-real-ip'};
const payload={id:'8c9e0a12-1234-4abc-8def-aabbccddeeff',name:'Local QA',email:'qa@example.test',company:'QA',role_type:'Test',message:'A controlled local test message.',captcha:'test-proof'};
const request=(body=payload,headers={})=>new Request(origin+'/contact',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','x-real-ip':'127.0.0.1',...headers},body:JSON.stringify(body)});

test('malformed bodies, fields, UUIDs and honeypots fail before any network call',async()=>{
  let calls=0;
  const handler=contactHandler(env,async()=>{calls++;throw new Error('Must not reach a network');});
  for(const body of [null,[],{}, {...payload,name:' '},{...payload,email:'bad'},{...payload,message:'short'},{...payload,id:'-'.repeat(36)},{...payload,website:'bot.example'},{...payload,captcha:''}]) assert.equal((await handler(request(body))).status,400);
  assert.equal(calls,0);
});
test('origin, method, content type and body-size restrictions fail closed',async()=>{
  const handler=contactHandler(env,async()=>{throw new Error('No network expected');});
  assert.equal((await handler(request(payload,{Origin:'https://unapproved.example'}))).status,403);
  assert.equal((await handler(new Request(origin+'/contact',{headers:{Origin:origin}}))).status,405);
  assert.equal((await handler(request(payload,{'Content-Type':'text/plain'}))).status,415);
  assert.equal((await handler(request({...payload,message:'x'.repeat(20000)}))).status,413);
  const options=await handler(new Request(origin+'/contact',{method:'OPTIONS',headers:{Origin:origin}}));
  assert.equal(options.status,204);assert.equal(options.headers.get('Access-Control-Allow-Origin'),origin);
});
test('unconfigured contact, missing proxy trust and bad CAPTCHA never store messages',async()=>{
  assert.equal((await contactHandler({ALLOWED_ORIGINS:origin})(request())).status,503);
  const proof=async()=>new Response(JSON.stringify({success:true,action:'portfolio-contact',hostname:'127.0.0.1'}));
  assert.equal((await contactHandler({...env,TRUSTED_IP_HEADER:''},proof)(request())).status,503);
  assert.equal((await contactHandler({...env,TRUSTED_IP_HEADER:'x-forwarded-for'},proof)(request())).status,503);
  for(const response of [{success:false},{success:true,action:'wrong',hostname:'127.0.0.1'},{success:true,action:'portfolio-contact',hostname:'other.example'}]) {
    assert.equal((await contactHandler(env,async()=>new Response(JSON.stringify(response)))(request())).status,400);
  }
});
test('upstream failures and rate limits return bounded, non-secret errors',async()=>{
  const proof={success:true,action:'portfolio-contact',hostname:'127.0.0.1'};
  for(const [code,status] of [['P0001',429],['database-unavailable',503]]) {
    const handler=contactHandler(env,async url=>new Response(JSON.stringify(String(url).includes('siteverify')?proof:{code,message:'private upstream detail'}),{status:String(url).includes('siteverify')?200:400}));
    const response=await handler(request());assert.equal(response.status,status);assert(!(await response.text()).includes('private upstream detail'));
  }
  assert.equal((await contactHandler(env,async()=>{throw new Error('private secret');})(request())).status,503);
});
test('success explicitly confirms storage without claiming email delivery',async()=>{
  const calls=[];
  const handler=contactHandler(env,async(url,options)=>{
    calls.push({url:String(url),body:options.body});
    if(String(url).includes('siteverify')) return new Response(JSON.stringify({success:true,action:'portfolio-contact',hostname:'127.0.0.1'}));
    return new Response(null,{status:204});
  });
  const response=await handler(request());assert.equal(response.status,201);assert.deepEqual(await response.json(),{stored:true,emailed:false});
  const verifyParams=calls[0].body;
  assert.equal(verifyParams.get('idempotency_key'),payload.id);
  assert.equal(verifyParams.get('remoteip'),'127.0.0.1');
  const stored=JSON.parse(calls[2].body);assert.equal(stored.id,payload.id);assert.equal(stored.email,payload.email);assert(!('captcha' in stored));assert(!('website' in stored));
});
test('cf-connecting-ip works when explicitly trusted',async()=>{
  const handler=contactHandler({...env,TRUSTED_IP_HEADER:'cf-connecting-ip'},async url=>{
    if(String(url).includes('siteverify')) return new Response(JSON.stringify({success:true,action:'portfolio-contact',hostname:'127.0.0.1'}));
    return new Response(null,{status:204});
  });
  const req=new Request(origin+'/contact',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','cf-connecting-ip':'203.0.113.10'},body:JSON.stringify(payload)});
  const response=await handler(req);assert.equal(response.status,201);
});
test('optional Resend email escapes HTML and updates delivery_status on success',async()=>{
  const calls=[];
  const xssPayload={...payload,name:'<script>alert(1)</script>',message:'Hello <b>world</b> & team members!'};
  const mailEnv={...env,RESEND_API_KEY:'re_test_key',CONTACT_EMAIL_FROM:'Portfolio <noreply@example.test>',CONTACT_EMAIL_TO:'owner@example.test'};
  const handler=contactHandler(mailEnv,async(url,options)=>{
    calls.push({url:String(url),method:options.method,body:options.body,headers:options.headers});
    if(String(url).includes('siteverify')) return new Response(JSON.stringify({success:true,action:'portfolio-contact',hostname:'127.0.0.1'}));
    if(String(url).includes('api.resend.com')) return new Response(JSON.stringify({id:'msg_123'}),{status:200});
    return new Response(null,{status:204});
  });
  const response=await handler(request(xssPayload));
  assert.equal(response.status,201);
  assert.deepEqual(await response.json(),{stored:true,emailed:true});
  const mailCall=calls.find(c=>c.url.includes('api.resend.com'));
  assert.ok(mailCall);
  const mailBody=JSON.parse(mailCall.body);
  assert.ok(mailBody.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!mailBody.html.includes('<script>'));
  assert.equal(mailBody.reply_to,xssPayload.email);
  const patchCall=calls.find(c=>c.method==='PATCH');
  assert.ok(patchCall);
  assert.deepEqual(JSON.parse(patchCall.body),{delivery_status:'emailed'});
});
test('Resend failure preserves stored inquiry and marks delivery_status failed',async()=>{
  const calls=[];
  const mailEnv={...env,RESEND_API_KEY:'re_test_key',CONTACT_EMAIL_FROM:'Portfolio <noreply@example.test>',CONTACT_EMAIL_TO:'owner@example.test'};
  const handler=contactHandler(mailEnv,async(url,options)=>{
    calls.push({url:String(url),method:options.method,body:options.body});
    if(String(url).includes('siteverify')) return new Response(JSON.stringify({success:true,action:'portfolio-contact',hostname:'127.0.0.1'}));
    if(String(url).includes('api.resend.com')) return new Response(JSON.stringify({message:'rate limited'}),{status:429});
    return new Response(null,{status:204});
  });
  const response=await handler(request());
  assert.equal(response.status,201);
  assert.deepEqual(await response.json(),{stored:true,emailed:false});
  const patchCall=calls.find(c=>c.method==='PATCH');
  assert.ok(patchCall);
  assert.deepEqual(JSON.parse(patchCall.body),{delivery_status:'failed'});
});
