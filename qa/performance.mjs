import {createServer} from 'node:http';
import {mkdirSync,readFileSync,statSync,readdirSync} from 'node:fs';
import {resolve,sep,extname} from 'node:path';
import {gzipSync, brotliCompressSync, constants} from 'node:zlib';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createRequire} from 'node:module';

mkdirSync("evidence", {recursive:true});
const root = resolve('out');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.txt':'text/plain','.woff2':'font/woff2','.webp':'image/webp','.ico':'image/x-icon'};
const cli = process.env.LIGHTHOUSE_CLI || createRequire(import.meta.url).resolve('lighthouse/cli/index.js');
const compress = process.env.ENCODING === 'br'
  ? bytes => brotliCompressSync(bytes, {params:{[constants.BROTLI_PARAM_QUALITY]: 5}})
  : gzipSync;
const encoding = process.env.ENCODING === 'br' ? 'br' : 'gzip';
// Precompress the static assets once, as on a static file host.
const encoded = new Map();
if (process.env.PLAIN !== '1') {
  for (const name of ['index.html', ...readdirSync(resolve(root,'_next/static/chunks')).map(file=>'_next/static/chunks/'+file)]) {
    const file = resolve(root,name);
    if (types[extname(file)]?.startsWith('text/')) encoded.set(file,compress(readFileSync(file)));
  }
}
const server = createServer((req,res) => {
  const url = new URL(req.url,'http://localhost');
  const file = resolve(root, url.pathname === '/' ? 'index.html' : '.'+decodeURIComponent(url.pathname));
  if (!file.startsWith(root+sep) || !statSync(file,{throwIfNoEntry:false})?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  const type = types[extname(file)] || 'application/octet-stream';
  res.setHeader('Content-Type',type);
  const data = readFileSync(file);
  if (process.env.PLAIN !== '1' && type.startsWith('text/') && req.headers['accept-encoding']?.includes(encoding)) {
    res.setHeader('Content-Encoding',encoding);
    res.end(encoded.get(file) ?? compress(data));
  } else res.end(data);
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
try {
  for (const name of process.argv.slice(2)) {
    const file = 'evidence/'+name+'.json';
    const args = [cli,'http://127.0.0.1:'+server.address().port,'--quiet','--chrome-flags=--headless','--output=json','--output-path='+file];
    if (process.env.TRACE === '1') args.push('--save-assets');
    if (name.includes('desktop')) args.push('--preset=desktop');
    await promisify(execFile)(process.execPath,args);
    const result = JSON.parse(readFileSync(file,'utf8'));
    console.log(name,Object.values(result.categories).map(c=>c.score),result.audits['largest-contentful-paint'].displayValue,result.audits['total-blocking-time'].displayValue);
  }
} finally {server.close();}
