import {chromium,firefox,webkit} from 'playwright-core';
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {staticServer} from './static-server.mjs';

const routes = ['/','/projects/aura-bank','/projects/heartguard-ai','/projects/hospital-management','/projects/ml-showcase','/projects/pdf-tools','/projects/smart-timetable'];
const widths = [320,375,390,430,768,1024,1280,1366,1440,1600,1920];
const folder = process.env.QA_OUTPUT || 'evidence/readiness';
mkdirSync(folder,{recursive:true});
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'),'utf8');
const {server,url} = await staticServer();
const results = {checks:[],overflow:[],axe:[],screenshots:[],errors:[],consoleErrors:[],networkFailures:[],navigationCancellations:[],blocked:new Set(),links:[]};
let activePage;
const check = async (name,fn) => {
  try {await fn();results.checks.push({name,status:'PASS'});} catch(error) {
    const debug=activePage && !activePage.isClosed() ? await activePage.locator('button[aria-pressed]').evaluateAll(els=>els.map(el=>({text:el.textContent?.trim(),pressed:el.getAttribute('aria-pressed')}))) : [];
    if(activePage && !activePage.isClosed()) await activePage.screenshot({path:folder+'/failed-'+results.checks.length+'.png',timeout:60000}).catch(()=>{});
    results.checks.push({name,status:'FAIL',error:String(error),debug});
  }
};
async function settle(page) {
  await page.evaluate(async () => {await document.fonts.ready;await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));});
  await page.waitForFunction(() => {
    let el=document.querySelector('h1');
    while (el) {if (getComputedStyle(el).opacity === '0') return false;el=el.parentElement;}
    // Wait for content's actual entrance opacity to settle before measuring
    // static contrast. Ignore decorative/empty layers intentionally transparent.
    const settled=[...document.querySelectorAll('[style]')].every(node=>{
      if(!node.style.opacity || !node.textContent?.trim() || !node.getClientRects().length || node.closest('[aria-hidden="true"]')) return true;
      return Number(node.style.opacity)>=0.999 || getComputedStyle(node).visibility==='hidden';
    });
    return document.readyState === 'complete' && settled;
  },null,{timeout:10000});
}
async function context(browser,theme='dark',width=1366) {
  const ctx = await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  ctx.setDefaultTimeout(7000);
  ctx.on('page',page=>{
    page.on('console',message=>{
      if(message.type() !== 'error') return;
      const location=message.location().url;
      if(location?.startsWith(url) || !message.text().includes('Failed to load resource')) results.consoleErrors.push({text:message.text(),location});
    });
    page.on('response',response=>{
      if(response.url().startsWith(url) && response.status()>=400) results.networkFailures.push({url:response.url(),status:response.status()});
    });
    page.on('requestfailed',request=>{
      if(!request.url().startsWith(url)) return;
      const failure={url:request.url(),error:request.failure()?.errorText};
      if(['net::ERR_ABORTED','NS_BINDING_ABORTED','Load request cancelled'].includes(failure.error)) results.navigationCancellations.push(failure);
      else results.networkFailures.push(failure);
    });
  });
  await ctx.addInitScript(theme=>{if (!localStorage.getItem('theme')) localStorage.setItem('theme',theme);},theme);
  await ctx.route('**/*',route=>{
    if (new URL(route.request().url()).origin === url) return route.continue();
    results.blocked.add(new URL(route.request().url()).origin);
    return route.fulfill({status:503,contentType:'application/json',body:'{"error":"Isolated QA: external requests blocked"}'});
  });
  return ctx;
}
const browser = await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL || 'chrome',headless:true});
try {
  for (const theme of process.env.QA_CONTROLS_ONLY === '1' ? [] : ['dark','light']) {
    const ctx=await context(browser,theme);
    const page=await ctx.newPage();
    page.on('pageerror',error=>results.errors.push(String(error)));
    for (let index=0;index<routes.length;index++) {
      await page.goto(url+routes[index]);
      await settle(page);
      for (const width of widths) {
        await page.setViewportSize({width,height:900});
        await page.evaluate(()=>scrollTo(0,0)); await settle(page);
        const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
        results.overflow.push({route:routes[index],theme,width,...overflow,pass:overflow.scroll<=width+1});
        const name=`${theme}-${index}-${width}.png`;
        if(process.env.QA_NO_CAPTURE !== '1') {
          await page.screenshot({path:folder+'/'+name,animations:'disabled',timeout:60000});
          results.screenshots.push({route:routes[index],theme,width,file:name,visuallyInspected:false});
        }
      }
      await page.setViewportSize({width:1366,height:900});
      // Reveal every section without arbitrary waits before full-page capture/axe.
      for(let y=0;y<await page.evaluate(()=>document.documentElement.scrollHeight);y+=600) {await page.evaluate(y=>scrollTo(0,y),y);await settle(page);}
      await page.evaluate(()=>scrollTo(0,0)); await settle(page);
      if(process.env.QA_NO_CAPTURE !== '1') await page.screenshot({path:`${folder}/${theme}-${index}-full.png`,fullPage:true,animations:'disabled',timeout:60000});
      await page.addScriptTag({content:axe});
      const scan=await page.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
      results.axe.push({route:routes[index],theme,violations:scan.violations});
      const links=await page.locator('a[href]').evaluateAll(els=>els.map(el=>el.getAttribute('href')));
      results.links.push(...links);
    }
    await ctx.close();
  }
  const ctx=await context(browser,'dark',390);
  const page=await ctx.newPage();
  activePage=page;
  await page.goto(url);await settle(page);
  await check('Mobile navigation opens; Escape closes and retains trigger focus',async()=>{
    const menu=page.getByRole('button',{name:'Toggle Navigation Menu'});
    await menu.focus();await page.keyboard.press('Enter');
    assert.equal(await menu.getAttribute('aria-expanded'),'true');
    await page.locator('#mobile-navigation a').last().focus();
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>document.querySelector('[aria-label="Toggle Navigation Menu"]').getAttribute('aria-expanded')==='false');
    assert(await menu.evaluate(el=>el===document.activeElement));
  });
  await check('Theme selection survives reload',async()=>{
    await page.getByRole('button',{name:/Switch to light/i}).first().click();
    await page.reload();await settle(page);
    assert(await page.locator('html').evaluate(el=>el.classList.contains('light')));
  });
  await check('Project search filters and clear restores',async()=>{
    const search=page.getByLabel('Search projects');await search.fill('unmatched-qa-query');
    await page.getByText(/No projects match/i).waitFor();await search.fill('');
    await page.getByText('Smart Timetable Management System',{exact:true}).waitFor();
    assert.deepEqual((await page.locator('#projects h3').allTextContents()).slice(0,2),['Smart Timetable Management System','Aura Bank']);
  });
  await check('Credential dialog keyboard focus trap, Escape and restoration',async()=>{
    const card=page.locator('#certifications').getByRole('button').filter({hasText:/AWS Certified Cloud Practitioner/}).first();
    await card.focus();await page.keyboard.press('Enter');
    const dialog=page.getByRole('dialog');await dialog.waitFor();
    for(let i=0;i<12;i++) {await page.keyboard.press('Tab');assert(await dialog.evaluate(el=>el.contains(document.activeElement)));}
    await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
    assert(await card.evaluate(el=>el===document.activeElement));
  });
  await check('All 17 credential previews load and close by keyboard',async()=>{
    const source=readFileSync('src/components/Certifications.tsx','utf8');
    const titles=[...source.matchAll(/title: "([^"]+)"/g)].map(match=>match[1]);
    assert.equal(titles.length,17);
    const search=page.getByLabel('Search credentials');
    for(const title of titles) {
      await search.fill(title);
      const card=page.locator('#certifications').getByRole('button').filter({hasText:title}).first();
      await card.focus();await page.keyboard.press('Enter');
      const dialog=page.getByRole('dialog');await dialog.waitFor();
      await dialog.locator('img').first().evaluate(img=>img.decode());
      assert(await dialog.locator('img').first().evaluate(img=>{
        const image=img.getBoundingClientRect(),frame=img.parentElement.getBoundingClientRect();
        const preview=img.closest('[data-credential-preview]'),details=document.querySelector('[data-credential-details]');
        const last=preview.lastElementChild.getBoundingClientRect();
        const flow=innerWidth>=1024||(details.getBoundingClientRect().top>=last.bottom-1&&preview.getBoundingClientRect().bottom>=last.bottom-1);
        return flow&&image.top>=frame.top-1&&image.bottom<=frame.bottom+1&&image.left>=frame.left-1&&image.right<=frame.right+1;
      }),'Credential preview is cropped by its frame: '+title);
      await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
    }
    await search.fill('');
  });
  await check('December HackerRank certificate and all four recap images',async()=>{
    const card=page.locator('#certifications').getByRole('button').filter({hasText:'HackerRank Orchestrate — December 2026'}).first();
    await card.click();const dialog=page.getByRole('dialog');await dialog.waitFor();
    const previews=dialog.getByRole('group',{name:'Achievement evidence'}).getByRole('button');
    assert.equal(await previews.count(),5);
    const files=['hackerrank-orchestrate-2026-12-certificate.png','hackerrank-2026-building-hours.png','hackerrank-2026-ai-tools.png','hackerrank-2026-best-finish.png','hackerrank-2026-summary.png'];
    for(let i=0;i<5;i++) {
      await previews.nth(i).click();
      await page.waitForFunction(file=>document.querySelector('[role="dialog"] img')?.getAttribute('src')?.includes(file),files[i]);
      await dialog.locator('img').first().evaluate(image=>image.decode());
      assert(await dialog.locator('img').first().evaluate(img=>{
        const image=img.getBoundingClientRect(),frame=img.parentElement.getBoundingClientRect();
        const preview=img.closest('[data-credential-preview]'),details=document.querySelector('[data-credential-details]');
        const last=preview.lastElementChild.getBoundingClientRect();
        return image.top>=frame.top-1&&image.bottom<=frame.bottom+1&&(innerWidth>=1024||details.getBoundingClientRect().top>=last.bottom-1);
      }),'Achievement evidence image is cropped');
      assert.equal(await previews.nth(i).getAttribute('aria-pressed'),'true');
    }
    await page.addScriptTag({content:axe});
    const violations=await page.evaluate(async()=> (await window.axe.run(document.querySelector('[role="dialog"]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations);
    assert.deepEqual(violations.map(v=>v.id),[]);
    await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  });
  await check('All three academic previews retain images and restore focus',async()=>{
    for(const name of ['View Rank Card','View 12th Marks Memo','View 10th Certificate']) {
      const trigger=page.getByRole('button',{name,exact:true});await trigger.focus();await page.keyboard.press('Enter');
      const dialog=page.getByRole('dialog');await dialog.waitFor();await dialog.locator('img').first().evaluate(img=>img.decode());
      await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert(await trigger.evaluate(el=>el===document.activeElement));
    }
  });
  await check('Device poll has selected state and persists without shared write',async()=>{
    const tab=page.getByRole('button',{name:'DevOps Lab Poll'});
    await tab.click();
    await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true',await tab.elementHandle());
    const vote=page.getByRole('button').filter({hasText:'AWS EKS Multi-Region Cluster & Karpenter'}).first();
    await vote.click();assert.equal(await vote.getAttribute('aria-pressed'),'true');
    await page.reload();await settle(page);await page.getByRole('button',{name:'DevOps Lab Poll'}).click();
    assert.equal(await vote.getAttribute('aria-pressed'),'true');
  });
  await check('Device endorsements toggle with honest label',async()=>{
    await page.getByRole('button',{name:'Endorse Skills',exact:true}).click();
    const skill=page.getByRole('button').filter({hasText:'Docker & Containers'}).first();
    await skill.click();assert.equal(await skill.getAttribute('aria-pressed'),'true');
    assert((await skill.textContent()).includes('Selected on this device'));
    await skill.click();assert.equal(await skill.getAttribute('aria-pressed'),'false');
  });
  await check('Inquiry unavailable retains fields and announces failure',async()=>{
    await page.getByRole('button',{name:'Direct Reach Out'}).click();
    await page.getByLabel('Your Name').fill('Local QA');await page.getByLabel('Email Address').fill('qa@example.test');
    await page.getByLabel('Your Message').fill('Controlled local inquiry for QA only.');
    await page.getByRole('button',{name:'Send inquiry',exact:true}).click();
    await page.getByRole('alert').filter({hasText:'Could not confirm'}).waitFor();
    assert.equal(await page.getByLabel('Your Message').inputValue(),'Controlled local inquiry for QA only.');
  });
  for (const route of routes.slice(1)) await check('Case-study selections '+route,async()=>{
    await page.goto(url+route);await settle(page);
    if(route==='/projects/smart-timetable') {
      for(const section of ['Overview','Architecture','Validation and scope']) {
        const link=page.getByRole('navigation',{name:'Case study sections'}).getByRole('link',{name:section,exact:true});
        const target=await link.getAttribute('href');await link.click();assert(page.url().endsWith(target));
      }
      return;
    }
    const controls=page.locator('button[aria-pressed]:not([aria-label]),button[role="tab"]');
    const count=await controls.count();assert(count>0);
    for (let i=0;i<count;i++) {
      const control=controls.nth(i);await control.click();
      await page.waitForFunction(el=>el.getAttribute('aria-pressed')==='true'||el.getAttribute('aria-selected')==='true',await control.elementHandle());
    }
  });
  await ctx.close();
  for (const name of ['firefox','webkit']) await check(name+' direct route smoke and theme',async()=>{
    const other=await ({firefox,webkit})[name].launch({headless:true});
    try {
      const ctx=await context(other,'light',390);const page=await ctx.newPage();
      for(const route of routes) {const response=await page.goto(url+route);assert.equal(response.status(),200);await page.locator('h1').waitFor();await settle(page);assert(await page.locator('html').evaluate(el=>el.classList.contains('light')));}
      await ctx.close();
    } finally {await other.close();}
  });
  const localLinks=[...new Set(results.links)].filter(href=>href?.startsWith('/'));
  for (const href of localLinks) await check('Local destination '+href,async()=>{
    const response=await fetch(url+href);assert.equal(response.status,200);
    if (href.includes('#')) {const html=await response.text();assert(html.includes('id="'+href.split('#')[1]+'"'));}
  });
  await check('Static 404 response',async()=>assert.equal((await fetch(url+'/missing-qa-route')).status,404));
} finally {
  await browser.close();server.close();results.blocked=[...results.blocked];results.links=[...new Set(results.links)];
  writeFileSync(folder+'/results.json',JSON.stringify(results,null,2));
}
console.log(JSON.stringify({checks:results.checks.length,failed:results.checks.filter(c=>c.status==='FAIL'),overflow:results.overflow.length,overflowFailures:results.overflow.filter(c=>!c.pass),axe:results.axe.length,axeViolations:results.axe.flatMap(c=>c.violations).length,screenshots:results.screenshots.length,errors:results.errors,consoleErrors:results.consoleErrors,networkFailures:results.networkFailures},null,2));
if (results.checks.some(c=>c.status==='FAIL') || results.overflow.some(c=>!c.pass) || results.axe.some(c=>c.violations.length) || results.errors.length || results.consoleErrors.length || results.networkFailures.length) process.exitCode=1;
