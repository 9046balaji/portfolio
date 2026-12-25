import {chromium} from 'playwright-core';
import {strict as assert} from 'node:assert';
import {mkdirSync,writeFileSync} from 'node:fs';
import {staticServer} from './static-server.mjs';
const folder='evidence/readiness-early';mkdirSync(folder,{recursive:true});
const {server,url}=await staticServer();const browser=await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL||'chrome'});
const results=[];
try {
 for(const target of ['projects','certifications','contact']) {
  const ctx=await browser.newContext({viewport:{width:390,height:844}});
  await ctx.route('**/*',async route=>{
   const request=route.request();
   if(new URL(request.url()).origin!==url)return route.fulfill({status:503,body:'{}'});
   // Fault injection: make on-demand script delivery visibly slower. There is
   // no wait before clicking a newly reached section or retry of a lost click.
   if(request.url().endsWith('.js'))await new Promise(done=>setTimeout(done,250));
   return route.continue();
  });
  const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url);const welcome=page.getByRole('dialog',{name:'Deployment simulation'});
  await welcome.waitFor();await welcome.getByRole('button',{name:'Skip (Esc)',exact:true}).click();
  await page.locator('#'+target).scrollIntoViewIfNeeded();
  if(target==='projects') {
   const filter=page.getByRole('button').filter({hasText:'DevOps & Infrastructure'}).first();
   await filter.click();await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true',await filter.elementHandle());
   assert((await page.locator('#projects h3').allTextContents()).some(t=>t.includes('Docker')));
  } else if(target==='certifications') {
   const card=page.locator('#certifications').getByRole('button').filter({hasText:'AWS Certified Cloud Practitioner'}).first();
   await card.click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
   await page.getByRole('dialog').waitFor({state:'detached'});assert(await card.evaluate(el=>el===document.activeElement));
  } else {
   const tab=page.getByRole('button',{name:'DevOps Lab Poll'});await tab.click();
   await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true',await tab.elementHandle());
   const vote=page.getByRole('button').filter({hasText:'AWS EKS Multi-Region Cluster & Karpenter'}).first();
   await vote.click();await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true',await vote.elementHandle());
  }
  assert.deepEqual(errors,[]);results.push({target,status:'PASS'});console.log('PASS first interaction with delayed scripts: '+target);await ctx.close();
 }
 // Every project card is inspected through the real search/disclosure UI.
 for(const width of [320,390,768,1366]) {
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.fulfill({status:503,body:'{}'}));
  const page=await ctx.newPage();await page.goto(url);
  const search=page.getByLabel('Search projects');await search.fill(' ');
  const more=page.locator('#projects button').filter({hasText:/Show.*More|View.*More/i});
  if(await more.count())await more.first().click();
  // Selecting both category filters exposes all 15 cards without pagination.
  let cards=0,disclosures=0;
  for(const category of ['Core Systems & AI','DevOps & Infrastructure']) {
   const filter=page.locator('#projects button').filter({hasText:category}).first();await filter.click();
   await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true',await filter.elementHandle());
   const expected=Number(await filter.locator('span').last().innerText());
   await page.waitForFunction(count=>document.querySelectorAll('#projects h3').length===count,expected);
   const headings=page.locator('#projects h3');cards+=await headings.count();
   const buttons=page.locator('#projects button[aria-expanded]:visible');
   for(let i=0;i<await buttons.count();i++) {
    const button=buttons.nth(i);await button.click();assert.equal(await button.getAttribute('aria-expanded'),'true');
    const id=await button.getAttribute('aria-controls');assert((await page.locator('#'+id).innerText()).length>10);
    await button.click();assert.equal(await button.getAttribute('aria-expanded'),'false');disclosures++;
   }
  }
  assert.equal(cards,15);results.push({width,cards,disclosures,status:'PASS'});console.log('PASS all 15 project cards: '+width);await ctx.close();
 }
} finally {await browser.close();server.close();writeFileSync(folder+'/results.json',JSON.stringify(results,null,2));}
