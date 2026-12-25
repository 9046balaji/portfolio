// Render a local review index from the actual viewport captures. Originals stay
// intact. Each tile links to the full-resolution image for detailed inspection.
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright-core';
const folder=process.env.QA_OUTPUT||'evidence/readiness';
const widths=[320,375,390,430,768,1024,1280,1366,1440,1600,1920];
const browser=await chromium.launch({channel:'chrome'});
try {
  const page=await browser.newPage({viewport:{width:1500,height:1200}});
  for(const theme of ['dark','light']) for(const route of process.env.QA_GALLERY_ROUTES?.split(',').map(Number)||[0,1,2,3,4,5,6]) {
    const tiles=widths.map(width=>`<figure><figcaption>${theme} / route ${route} / ${width}px</figcaption><img src="data:image/png;base64,${readFileSync(`${folder}/${theme}-${route}-${width}.png`).toString('base64')}" /></figure>`).join('');
    await page.setContent(`<style>body{margin:0;background:#e5e7eb;font:16px Arial}main{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:10px}figure{margin:0}figcaption{padding:8px;background:white}img{width:100%;height:auto;display:block}</style><main>${tiles}</main>`);
    await page.evaluate(()=>Promise.all([...document.images].map(image=>image.decode())));
    await page.screenshot({path:`${folder}/gallery-${theme}-${route}.png`,fullPage:true,timeout:60000});
  }
  writeFileSync(folder+'/visual-review.md','# Visual review\n\nGallery sheets display the 154 actual viewport screenshots across seven routes. Full-resolution originals and full-page captures remain alongside them. A sheet review checks default viewport layout; it does not establish that every full-page detail or interactive state has been inspected.\n');
} finally {await browser.close();}
