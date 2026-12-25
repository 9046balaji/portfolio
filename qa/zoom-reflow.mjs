// Real Chromium page zoom configured in a disposable Chrome profile. Validate
// the resulting DPR and CSS viewport against 100%; never infer zoom from keys.
import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {strict as assert} from 'node:assert';
import {staticServer} from './static-server.mjs';
const folder='evidence/readiness-zoom';mkdirSync(folder,{recursive:true});
const routes=['/','/projects/aura-bank','/projects/heartguard-ai','/projects/hospital-management','/projects/pdf-tools','/projects/ml-showcase','/projects/smart-timetable'];
const {server,url}=await staticServer();const results=[];let base;
try {
 for(const zoom of [1,2,4]) {
  const profile=resolve(folder,'profile-'+zoom);mkdirSync(profile+'/Default',{recursive:true});
  // ChromeZoomLevelPrefs uses the "x" partition key for the default profile.
  writeFileSync(profile+'/Default/Preferences',JSON.stringify({partition:{default_zoom_level:{x:Math.log(zoom)/Math.log(1.2)}}}));
  const context=await chromium.launchPersistentContext(profile,{channel:'chrome',headless:true,viewport:null,reducedMotion:'reduce',args:['--window-size=1280,1000']});
  try {
   await context.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.fulfill({status:503,body:'{}'}));
   for(const theme of ['dark','light']) {
    const page=await context.newPage();await page.addInitScript(theme=>localStorage.setItem('theme',theme),theme);
    for(const route of routes) {
     await page.goto(url+route);await page.evaluate(()=>document.fonts.ready);
     const measured=await page.evaluate(()=>({width:innerWidth,height:innerHeight,dpr:devicePixelRatio,documentWidth:document.documentElement.scrollWidth,scale:visualViewport.scale}));
     if(!base)base=measured;
     assert(Math.abs(measured.dpr/base.dpr-zoom)<0.05,'Chrome did not apply real page zoom');
     assert(Math.abs(measured.width*zoom-base.width)<5,'CSS viewport does not match page zoom');
     assert(measured.documentWidth<=measured.width+1,'Overflow at '+zoom*100+'% '+route);
     const file=`${zoom*100}-${theme}-${route.split('/').at(-1)||'home'}.png`;
     await page.screenshot({path:folder+'/'+file,animations:'disabled'});
     results.push({zoom:zoom*100,theme,route,...measured});
    }
    await page.close();
   }
  } finally {await context.close();}
  console.log('PASS actual Chrome profile zoom '+zoom*100+'%');
 }
} finally {server.close();writeFileSync(folder+'/results.json',JSON.stringify(results,null,2));}
