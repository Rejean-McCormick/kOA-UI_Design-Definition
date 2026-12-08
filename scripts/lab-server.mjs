import {createServer} from 'node:http';
import {createReadStream, statSync, realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve, extname, sep} from 'node:path';
const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const port=Number(process.env.KOA_LAB_PORT||8080);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8','.webp':'image/webp','.gif':'image/gif','.avif':'image/avif','.jpeg':'image/jpeg'};
createServer((req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1');
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
    if(url.pathname==='/'){res.writeHead(302,{Location:'/reference/facet/'}).end();return;}
    const path=decodeURIComponent(url.pathname);
    if(!/^\/(reference|labs|dist|showcase|adapters|components|examples|documentation\/preview)\//.test(path)){res.writeHead(404).end();return;}
    let file=resolve(root,'.'+path);
    if(!file.startsWith(root+sep))throw Error();
    if(statSync(file).isDirectory())file=resolve(file,'index.html');
    file=realpathSync(file); if(!file.startsWith(root+sep))throw Error();
    const relative=file.slice(root.length+1).split(sep);
    if(relative[0]==='documentation'&&relative[1]!=='preview')throw Error();
    if(!['documentation','reference','labs','dist','showcase','adapters','components','examples'].includes(relative[0])||relative.some(x=>x.startsWith('.')))throw Error();
    const type=mime[extname(file)];if(!type)throw Error();
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
  }catch{res.writeHead(404).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`kOA Facet (official): http://127.0.0.1:${port}/reference/facet/\nDocumentation: http://127.0.0.1:${port}/documentation/preview/\nResearch: http://127.0.0.1:${port}/labs/`));
