// 3D icons: three.js aur is file ko ek folder me rakho (npm i three@0.180.0), phir node art.mjs aur python3 art-webp.py png <art folder>
import {createRequire} from 'module';import fs from 'fs';import http from 'http';import path from 'path';const {chromium}=createRequire('/')('playwright');
const srv=http.createServer((q,s)=>{const f='.'+decodeURIComponent(q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.js':'text/javascript','.html':'text/html','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});s.end(d)})}).listen(0);
const only=process.argv.slice(2);fs.mkdirSync('png',{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:900,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto('http://localhost:'+srv.address().port+'/art.html');await p.waitForFunction('window.ready',{timeout:30000});
const names=only.length?only:await p.evaluate('names');console.time('t');
for(const n of names){const d=await p.evaluate(n=>draw(n),n);fs.writeFileSync('png/'+n+'.png',Buffer.from(d.split(',')[1],'base64'))}
console.timeEnd('t');console.log(names.length);await b.close();srv.close();
