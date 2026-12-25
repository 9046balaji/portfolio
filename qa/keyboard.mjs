import {chromium} from 'playwright-core';
import {strict as assert} from 'node:assert';
import {mkdirSync,writeFileSync} from 'node:fs';
import {staticServer} from './static-server.mjs';
const folder='evidence/readiness-keyboard';mkdirSync(folder,{recursive:true});
const {server,url}=await staticServer();const browser=await chromium.launch({channel:process.env.QA_BROWSER_CHANNEL||'chrome'});
const results=[];
try {
 for(const width of [320,1366]) {
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.fulfill({status:503,body:'{}'}));
  const page=await ctx.newPage();
  for(const route of ['/','/projects/aura-bank','/projects/heartguard-ai','/projects/hospital-management','/projects/pdf-tools','/projects/ml-showcase','/projects/smart-timetable']) {
   await page.goto(url+route);await page.evaluate(()=>document.fonts.ready);
   const focused=[];let first;
   for(let i=0;i<250;i++) {
    await page.keyboard.press('Tab');
    const state=await page.evaluate(()=>{
     const el=document.activeElement;if(!el||el===document.body)return null;
     const r=el.getBoundingClientRect(),s=getComputedStyle(el),nav=document.querySelector('nav');
     const navBottom=nav?.getBoundingClientRect().bottom||0;
     return {key:el.outerHTML.slice(0,450),name:el.getAttribute('aria-label')||el.textContent.trim().slice(0,80),
      focusVisible:el.matches(':focus-visible'),outline:parseFloat(s.outlineWidth)>0&&s.outlineStyle!=='none',
      obscured:r.bottom<=navBottom&&!el.closest('nav'),offscreen:r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight};
    });
    if(!state)continue;
    if(state.key===first)break;if(!first)first=state.key;
    focused.push(state);
   }
   assert(focused.length>5,'Keyboard did not reach page controls');
   const failures=focused.filter(s=>!s.focusVisible||!s.outline||s.obscured||s.offscreen);
   results.push({route,width,focused:focused.length,failures});
  }
  await ctx.close();
 }
} finally {await browser.close();server.close();writeFileSync(folder+'/results.json',JSON.stringify(results,null,2));}
console.log(JSON.stringify(results,null,2));if(results.some(r=>r.failures.length))process.exitCode=1;
