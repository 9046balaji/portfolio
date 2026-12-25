import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {staticServer} from './static-server.mjs';
mkdirSync('evidence',{recursive:true});
const walk=folder=>readdirSync(folder,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(join(folder,entry.name)):[join(folder,entry.name)]);
const assets=walk('public').map(file=>{
  const original=readFileSync(file), exported=readFileSync(file.replace(/^public/,'out'));
  return {file,bytes:original.length,identical:original.equals(exported),sha256:createHash('sha256').update(original).digest('hex')};
});
const external=new Set();
for(const file of walk('src').filter(file=>/\.(tsx?|css)$/.test(file))) {
  const source=readFileSync(file,'utf8');
  for(const match of source.matchAll(/(?:href=|github: |demo: |verificationUrl: )"(https:\/\/[^"<>]+)"/g)) external.add(match[1]);
}
// A known inaccessible repository remains hidden until public access is proven.
external.add('https://github.com/9046balaji/Time-Table');
const links=[];const queue=[...external];
await Promise.all(Array.from({length:4},async()=>{
  while(queue.length) {
    const url=queue.shift();
    try {
      const response=await fetch(url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(20000)});
      await response.body?.cancel();links.push({url,status:response.status,finalUrl:response.url});
    } catch(error) {links.push({url,status:'UNVERIFIED',error:error.name});}
  }
}));
const {server,url}=await staticServer();
const downloads=[];
try {
  for(const asset of assets) {
    const path='/'+asset.file.slice('public'.length+1).replaceAll('\\','/');
    const response=await fetch(url+path);downloads.push({path,status:response.status});await response.body?.cancel();
  }
} finally {server.close();}
writeFileSync('evidence/readiness-assets-links.json',JSON.stringify({assets,downloads,links},null,2));
console.log(JSON.stringify({assets:assets.length,changed:assets.filter(asset=>!asset.identical),downloadFailures:downloads.filter(asset=>asset.status!==200),external:links.length,externalUnverified:links.filter(link=>link.status!==200)},null,2));
if(assets.some(asset=>!asset.identical)||downloads.some(asset=>asset.status!==200)) process.exitCode=1;
