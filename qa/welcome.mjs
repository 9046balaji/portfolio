import {chromium} from 'playwright-core';
import {strict as assert} from 'node:assert';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {staticServer} from './static-server.mjs';
mkdirSync('evidence',{recursive:true});
mkdirSync('evidence/readiness-welcome',{recursive:true});
const {server,url}=await staticServer();
const browser=await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL || 'chrome'});
const results=[];
const axe=readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'),'utf8');
async function context(reducedMotion,theme='dark') {
  const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion});
  ctx.setDefaultTimeout(8000);
  await ctx.addInitScript(theme=>localStorage.setItem('theme',theme),theme);
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.fulfill({status:503,body:'{}'}));
  return ctx;
}
try {
  const ctx=await context('no-preference');const page=await ctx.newPage();
  await page.goto(url);const intro=page.getByRole('dialog',{name:'Deployment simulation'});
  await intro.waitFor();const started=Date.now();
  await intro.waitFor({state:'detached',timeout:8000});
  const elapsed=Date.now()-started;assert(elapsed>=2500 && elapsed<7500);
  assert.notEqual(await page.evaluate(()=>document.body.style.overflow),'hidden');
  results.push({name:'Automatic introduction completes and dismisses with real timers',status:'PASS',elapsedMs:elapsed});
  console.log('PASS: automatic introduction dismisses',elapsed+'ms');
  // 2nd play (first reload) must immediately use the shortened duration.
  await page.reload();await intro.waitFor();const fastStart=Date.now();
  await intro.waitFor({state:'detached',timeout:4000});
  const fastElapsed=Date.now()-fastStart;assert(fastElapsed<2200,`Expected reduced intro under 2200ms, got ${fastElapsed}ms`);
  results.push({name:'2nd+ load uses shortened introduction duration',status:'PASS',elapsedMs:fastElapsed});
  console.log('PASS: 2nd+ load shortened intro',fastElapsed+'ms');
  await page.reload();await intro.waitFor();
  await intro.getByRole('button',{name:'Skip (Esc)',exact:true}).click();await intro.waitFor({state:'detached'});
  await page.getByRole('button',{name:'Replay welcome introduction',exact:true}).click();await intro.waitFor();
  await page.keyboard.press('Escape');await intro.waitFor({state:'detached'});
  assert(await page.getByRole('button',{name:'Replay welcome introduction',exact:true}).evaluate(el=>el===document.activeElement));
  results.push({name:'Refresh replays; Skip, replay and Escape restore focus',status:'PASS'});
  console.log('PASS: refresh, Skip, replay and Escape');
  // Navigating into a project and clicking Back must NOT reload or replay welcome.
  await page.getByRole('link',{name:/Case Study/i}).first().click();
  await page.waitForURL(/\/projects\//);
  await page.goBack();
  await page.waitForURL(u=>u.pathname==='/');
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.getByRole('dialog',{name:'Deployment simulation'}).count(),0);
  // Clicking the in-page "Back to Projects" link must also skip welcome.
  await page.getByRole('link',{name:/Case Study/i}).first().click();
  await page.waitForURL(/\/projects\//);
  await page.getByRole('link',{name:/Back to Projects/i}).click();
  await page.waitForURL(u=>u.pathname==='/');
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.getByRole('dialog',{name:'Deployment simulation'}).count(),0);
  results.push({name:'Project browser Back and Back to Projects do not replay welcome',status:'PASS'});
  console.log('PASS: project Back and Back to Projects skip welcome');
  await ctx.close();

  for(const theme of ['dark','light']) {
    const ctx=await context('reduce',theme);const page=await ctx.newPage();
    await page.goto(url);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    assert.equal(await page.getByRole('dialog',{name:'Deployment simulation'}).count(),0);
    await page.getByRole('button',{name:'Replay welcome introduction',exact:true}).click();
    const intro=page.getByRole('dialog',{name:'Deployment simulation'});await intro.waitFor();
    await page.waitForFunction(()=>Number(document.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow'))>=35);
    await intro.getByRole('button',{name:'Pause',exact:true}).click();
    const progress=await intro.getByRole('progressbar').getAttribute('aria-valuenow');assert(Number(progress)>0 && Number(progress)<100);
    // This quiet interval measures the requested pause behavior over several
    // 80ms ticks. It is not a readiness sleep before interacting with controls.
    await new Promise(resolve=>setTimeout(resolve,400));
    assert.equal(await intro.getByRole('progressbar').getAttribute('aria-valuenow'),progress);
    await intro.screenshot({path:`evidence/readiness-welcome/${theme}.png`,animations:'disabled'});
    await page.addScriptTag({content:axe});
    const violations=await page.evaluate(async()=> (await window.axe.run(document.querySelector('[role="dialog"]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations);
    assert.deepEqual(violations.map(v=>v.id),[]);
    await intro.getByRole('button',{name:'Resume',exact:true}).click();
    await intro.waitFor({state:'detached',timeout:6000});
    assert.notEqual(await page.evaluate(()=>document.body.style.overflow),'hidden');
    results.push({name:`${theme}: reduced motion skips auto-start; manual pause/resume, dismissal and modal axe`,status:'PASS'});
    console.log('PASS:',theme,'pause, resume, reduced motion and modal axe');
    await ctx.close();
  }
  console.log(JSON.stringify({passed:results.length,results},null,2));
} finally {
  await browser.close();server.close();
  writeFileSync('evidence/readiness-welcome.json',JSON.stringify({results,complete:results.length===6},null,2));
}
