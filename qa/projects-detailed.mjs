// Every case-study selection at every requested width and theme. External
// traffic is blocked; these checks validate the portfolio, not the applications.
import {chromium} from 'playwright-core';
import {strict as assert} from 'node:assert';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {staticServer} from './static-server.mjs';
const folder=process.env.QA_PROJECT_OUTPUT||'evidence/readiness-project-sections';mkdirSync(folder,{recursive:true});
const routes=process.env.QA_PROJECT_ROUTES?.split(',')||['aura-bank','heartguard-ai','hospital-management','pdf-tools','ml-showcase','smart-timetable'];
const widths=[320,375,390,430,768,1024,1280,1366,1440,1600,1920];
const results={states:[],errors:[],links:[],captures:[]};
const axe=readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'),'utf8');
const {server,url}=await staticServer();const browser=await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL||'chrome'});
try {
 for(const theme of ['dark','light']) {
  const ctx=await browser.newContext({viewport:{width:1366,height:900},reducedMotion:'reduce'});
  await ctx.addInitScript(theme=>localStorage.setItem('theme',theme),theme);
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.fulfill({status:503,body:'{}'}));
  const page=await ctx.newPage();page.on('pageerror',e=>results.errors.push(String(e)));
  for(const slug of routes) {
   await page.goto(url+'/projects/'+slug);await page.evaluate(()=>document.fonts.ready);
   const selectors=page.locator('button[aria-controls="'+slug+'-content"]');
   const count=await selectors.count();assert(count>0||slug==='smart-timetable','Missing case-study selectors: '+slug);
   for(const width of widths) {
    await page.setViewportSize({width,height:900});
    for(let index=0;index<Math.max(1,count);index++) {
     let label='All sections';
     if(count) {
      const button=selectors.nth(index);label=(await button.textContent()).trim();
      await button.click();assert.equal(await button.getAttribute('aria-pressed'),'true');
      await page.waitForFunction(id=>{
       const el=document.getElementById(id);if(!el)return false;
       const active=document.querySelector('button[aria-controls="'+id+'"][aria-pressed="true"]');
       if(!active)return false;
       const h=el.getBoundingClientRect();return h.height>0&&getComputedStyle(el).opacity==='1';
      },slug+'-content');
      // Wait for the selected panel's exit/entry to finish, rather than a sleep.
      await page.waitForFunction(({id,label})=>{
       const selected=document.querySelector('button[aria-controls="'+id+'"][aria-pressed="true"]');
       const panel=document.getElementById(id);
       return selected?.textContent.trim()===label && panel?.getAttribute('data-project-panel') === selected?.getAttribute('data-project-selector') && getComputedStyle(panel).opacity==='1';
      },{id:slug+'-content',label});
     }
     const panel=count?page.locator('#'+slug+'-content'):page.locator('article');
     await panel.scrollIntoViewIfNeeded();
     const geometry=await panel.evaluate(el=>({
      headings:[...el.querySelectorAll('h2,h3')].map(h=>h.textContent.trim()),
      text:el.textContent.trim().length,
      overflow:document.documentElement.scrollWidth>innerWidth+1,
      clipped:[...el.querySelectorAll('h2,h3,p,li')].filter(n=>{
       const r=n.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>innerWidth+1)&&!n.closest('pre,[class*="overflow-x-auto"]');
      }).map(n=>n.textContent.slice(0,100)),
      links:[...el.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))
     }));
     assert(geometry.text>30,'Empty panel '+slug+'/'+label);
     assert(!geometry.overflow,'Document overflow '+slug+'/'+label+'/'+width);
     assert.equal(geometry.clipped.length,0,'Clipped text '+slug+'/'+label+'/'+width+': '+geometry.clipped.join(';'));
     let violations=[];
     if(width===320||width===1366) {
      await page.addScriptTag({content:axe});
      violations=await page.evaluate(async()=> (await window.axe.run(document.querySelector('main'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
     }
     results.states.push({slug,theme,width,label,...geometry,violations});results.links.push(...geometry.links);
     if([390,1366].includes(width)) {
      const file=`${slug}-${theme}-${width}-${index}.png`;
      await panel.screenshot({path:folder+'/'+file,animations:'disabled'});results.captures.push({slug,theme,width,label,file});
     }
    }
   }
   console.log('PASS all section geometry: '+slug+' / '+theme);
  }
  await ctx.close();
 }
} finally {
 await browser.close();server.close();results.links=[...new Set(results.links)];writeFileSync(folder+'/results.json',JSON.stringify(results,null,2));
}
const violations=results.states.flatMap(s=>s.violations);
console.log(JSON.stringify({states:results.states.length,scans:results.states.filter(s=>[320,1366].includes(s.width)).length,violations,errors:results.errors,captures:results.captures.length},null,2));
if(violations.length||results.errors.length)process.exitCode=1;
