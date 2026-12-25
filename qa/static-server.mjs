import {createServer} from 'node:http';
import {readFileSync,statSync} from 'node:fs';
import {resolve,sep,extname} from 'node:path';
import {pathToFileURL} from 'node:url';

export async function staticServer(port = 0) {
  const root = resolve('out');
  const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.txt':'text/plain','.xml':'application/xml','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.pdf':'application/pdf'};
  const server = createServer((req,res) => {
    try {
      let file = resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
      if (file !== root && !file.startsWith(root+sep)) {res.writeHead(403).end();return;}
      if (statSync(file,{throwIfNoEntry:false})?.isDirectory()) {
        if (statSync(file+'.html',{throwIfNoEntry:false})?.isFile()) file += '.html';
        else file = resolve(file,'index.html');
      }
      if (!statSync(file,{throwIfNoEntry:false})?.isFile() && statSync(file+'.html',{throwIfNoEntry:false})?.isFile()) file += '.html';
      if (!statSync(file,{throwIfNoEntry:false})?.isFile()) {
        res.writeHead(404,{'Content-Type':'text/html'}).end(readFileSync(resolve(root,'404.html')));return;
      }
      res.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(readFileSync(file));
    } catch {res.writeHead(400).end();}
  });
  await new Promise(done=>server.listen(port,'127.0.0.1',done));
  return {server,url:'http://127.0.0.1:'+server.address().port};
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const {url} = await staticServer(Number(process.env.PORT || 4173));
  console.log(url);
}
