// Native browser zoom helper. Use the OS/browser controls to change zoom, then
// request /measure?label=200 to record actual viewport and DPR; no emulation.
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {writeFileSync,mkdirSync} from 'node:fs';
import {staticServer} from './static-server.mjs';
mkdirSync('evidence/zoom',{recursive:true});
const site=await staticServer();
const browser=await chromium.launch({channel:'chrome',headless:false,args:['--window-size=1280,1000']});
const context=await browser.newContext({viewport:null});
await context.route('**/*',r=>new URL(r.request().url()).origin===site.url?r.continue():r.fulfill({status:503,body:'{}'}));
const page=await context.newPage();await page.goto(site.url);
const results=[];
const control=createServer(async(req,res)=>{
  const url=new URL(req.url,'http://127.0.0.1');
  if(url.pathname==='/measure') {
    const label=url.searchParams.get('label') || 'baseline';
    if(!/^[a-z0-9-]+$/.test(label)) {res.writeHead(400).end();return;}
    const data=await page.evaluate(()=>({width:innerWidth,height:innerHeight,dpr:devicePixelRatio,scrollWidth:document.documentElement.scrollWidth,visualScale:visualViewport.scale}));
    results.push({label,...data});writeFileSync('evidence/zoom/measurements.json',JSON.stringify(results,null,2));
    await page.screenshot({path:'evidence/zoom/'+label+'.png'});
    res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(data));return;
  }
  if(url.pathname==='/stop'&&req.method==='POST') {
    res.end('Closed');await browser.close();site.server.close();control.close();return;
  }
  res.writeHead(404).end();
});
await new Promise(done=>control.listen(4174,'127.0.0.1',done));
console.log('Native zoom preview ready; measurements: http://127.0.0.1:4174/measure?label=baseline');
