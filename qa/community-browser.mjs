// Run only after a v2 export has been built for the isolated local Supabase.
// This is real local Auth/REST/browser integration, not response interception.
import {chromium} from 'playwright-core';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {staticServer} from './static-server.mjs';
mkdirSync('evidence',{recursive:true});
const config=JSON.parse(readFileSync(process.env.LOCAL_SUPABASE_CONFIG || 'evidence/local-backend-config.json','utf8').replace(/^\uFEFF/,''));
const api=config.API_URL || config.api_url;
assert(['localhost','127.0.0.1'].includes(new URL(api).hostname),'Loopback Supabase required');
const anon=config.ANON_KEY || config.anon_key, service=config.SERVICE_ROLE_KEY || config.service_role_key;
const ids=[],contexts=[],results=[];
const {server,url}=await staticServer();
const browser=await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL || 'chrome'});
async function rest(path,{token=service,method='GET',body}={}) {
  const response=await fetch(api+path,{method,headers:{apikey:anon,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(12000)});
  assert(response.ok,'Local backend request failed: '+response.status);
  return response.json().catch(()=>null);
}
async function account() {
  const email=`portfolio-ui-${crypto.randomUUID()}@example.test`,password=crypto.randomUUID()+'aA1!';
  const user=await rest('/auth/v1/admin/users',{method:'POST',body:{email,password,email_confirm:true}});ids.push(user.id);
  const context=await browser.newContext({viewport:{width:390,height:900},reducedMotion:'reduce'});contexts.push(context);
  await context.route('**/*',route=>[url,new URL(api).origin].includes(new URL(route.request().url()).origin)?route.continue():route.fulfill({status:503,body:'{}'}));
  const page=await context.newPage();await page.goto(url);
  await page.getByLabel('Account email',{exact:true}).fill(email);
  await page.getByLabel('Password',{exact:true}).fill(password);
  await page.getByRole('button',{name:'Sign in to community',exact:true}).click();
  await page.getByRole('button',{name:'Sign out of community',exact:true}).waitFor();
  return {page,context,id:user.id};
}
try {
  const first=await account(),second=await account();
  const priorCounts=await rest('/rest/v1/community_counts?kind=eq.poll&value=eq.eks-karpenter');
  const expectedCount=(priorCounts[0]?.count ?? 0)+1;
  results.push('Two independent accounts can sign in through the UI');
  await first.page.getByRole('button',{name:'DevOps Lab Poll',exact:true}).click();
  const choice=first.page.getByRole('button').filter({hasText:'AWS EKS Multi-Region Cluster & Karpenter'}).first();
  await choice.click();
  await first.page.waitForFunction(()=>[...document.querySelectorAll('button[aria-pressed="true"]')].some(button=>button.textContent.includes('AWS EKS Multi-Region')));
  await first.page.reload();await first.page.getByRole('button',{name:'Sign out of community',exact:true}).waitFor();
  await first.page.getByRole('button',{name:'DevOps Lab Poll',exact:true}).click();
  await first.page.waitForFunction(()=>[...document.querySelectorAll('button[aria-pressed="true"]')].some(button=>button.textContent.includes('AWS EKS Multi-Region')));
  results.push('Confirmed poll choice persists after reload');
  await second.page.getByRole('button',{name:'DevOps Lab Poll',exact:true}).click();
  await second.page.reload();await second.page.getByRole('button',{name:'Sign out of community',exact:true}).waitFor();
  await second.page.getByRole('button',{name:'DevOps Lab Poll',exact:true}).click();
  const secondChoice=second.page.getByRole('button').filter({hasText:'AWS EKS Multi-Region Cluster & Karpenter'}).first();
  await secondChoice.filter({hasText:`(${expectedCount})`}).waitFor();
  assert.equal(await secondChoice.getAttribute('aria-pressed'),'false');
  results.push('A second account sees the shared count without acquiring the first account selection');
  await first.page.getByRole('button',{name:'Guestbook',exact:true}).click();
  await first.page.getByLabel('Guestbook name').fill('Local UI QA');
  await first.page.getByLabel('Guestbook message').fill('Controlled pending guestbook entry for UI QA.');
  await first.page.getByRole('button',{name:'Sign Guestbook',exact:true}).click();
  await first.page.getByText('Entry saved for review.',{exact:true}).waitFor();
  await first.page.getByText('Waiting for review',{exact:true}).waitFor();
  assert(!(await rest('/rest/v1/community_public_guestbook')).some(entry=>entry.message==='Controlled pending guestbook entry for UI QA.'));
  await first.page.getByRole('button',{name:'Remove my entry',exact:true}).click();
  await first.page.getByText('Entry removed.',{exact:true}).waitFor();
  results.push('Pending guestbook entry remains private and its owner can remove it through the UI');
  await first.page.goto(url+'/projects/aura-bank');
  await first.page.getByRole('button',{name:'Rate 4 stars',exact:true}).click();
  await first.page.waitForFunction(()=>document.querySelector('[aria-label="Rate 4 stars"]').getAttribute('aria-pressed')==='true');
  await first.page.getByRole('button',{name:'Rate 5 stars',exact:true}).click();
  await first.page.waitForFunction(()=>document.querySelector('[aria-label="Rate 5 stars"]').getAttribute('aria-pressed')==='true');
  const reaction=first.page.getByRole('group',{name:'Project feedback'}).getByRole('button',{name:/^Kudos /});
  await reaction.click();await first.page.waitForFunction(()=>document.querySelector('[aria-label^="Kudos "]').getAttribute('aria-pressed')==='true');
  await reaction.click();await first.page.waitForFunction(()=>document.querySelector('[aria-label^="Kudos "]').getAttribute('aria-pressed')==='false');
  results.push('Account-owned ratings can change and reactions can be removed');
  console.log(JSON.stringify({passed:results.length,results},null,2));
} finally {
  for(const context of contexts) await context.close();await browser.close();server.close();
  for(const id of ids) await rest('/auth/v1/admin/users/'+id,{method:'DELETE'}).catch(()=>{});
  writeFileSync('evidence/readiness-community-browser.json',JSON.stringify({environment:'local Supabase with v2 export',results,complete:results.length===5},null,2));
}
