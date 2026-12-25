// Local contact sheets of the real section captures; originals are untouched.
import {chromium} from 'playwright-core';
import {readFileSync} from 'node:fs';
const folder=process.env.QA_PROJECT_OUTPUT||'evidence/readiness-project-sections';
const {captures}=JSON.parse(readFileSync(folder+'/results.json','utf8'));
const browser=await chromium.launch({channel:'chrome'});
try {
 const page=await browser.newPage({viewport:{width:2400,height:1000}});
 for(const slug of [...new Set(captures.map(c=>c.slug))])for(const theme of ['dark','light'])for(const width of [390,1366]) {
  const selected=captures.filter(c=>c.slug===slug&&c.theme===theme&&c.width===width);
  const tiles=selected.map(c=>`<figure><figcaption>${slug} / ${theme} / ${width}px / ${c.label}</figcaption><img src="data:image/png;base64,${readFileSync(folder+'/'+c.file).toString('base64')}" /></figure>`).join('');
  await page.setContent(`<style>body{margin:0;background:#ddd;font:16px Arial}main{display:flex;align-items:start;gap:10px;padding:10px}figure{margin:0;width:390px;flex:none}figcaption{padding:10px;background:white}img{width:100%;max-height:3200px;object-fit:contain;object-position:top;display:block}</style><main>${tiles}</main>`);
  await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  await page.screenshot({path:`${folder}/gallery-${slug}-${theme}-${width}.png`,fullPage:true});
 }
} finally {await browser.close();}
