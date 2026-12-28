#!/usr/bin/env node
/**
 * Draws ML problems' texts (statement, formats, rules, hints, editorial, both languages) with the site's own RichText and names what is not drawn:
 * a raw `$` or TeX command, and a formula of its own that scrolls at 340 or 620 px.   node scripts/ml-qa/text.mjs <problem folder>...
 * Pictures of the statement: /tmp/ml-qa-text-shots/<slug>.png. Built once into /tmp/ml-qa-text; delete that folder after the drawer changes.
 */
import { createRequire } from "node:module"; import fs from "node:fs"; import { createServer } from "node:http"; import { join, extname, dirname, resolve } from "node:path"; import { fileURLToPath } from "node:url";
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),"../.."), APP="/tmp/ml-qa-text"; const req=createRequire(ROOT+"/packages/e2e/package.json"); const {chromium}=req("@playwright/test");
if(!fs.existsSync(APP+"/index.html")){const {build}=await import(ROOT+"/node_modules/vite/dist/node/index.js");const P=ROOT+"/packages",M=ROOT+"/node_modules";
await build({root:ROOT+"/scripts/ml-qa/text-app",configFile:false,logLevel:"warn",base:"./",esbuild:{jsx:"automatic"},build:{outDir:APP,emptyOutDir:true},resolve:{alias:[{find:"@web",replacement:P+"/web/src"},{find:/^(react|react-dom|@tanstack)(\/.*)?$/,replacement:M+"/$1$2"}]}});}
const srv=createServer((q,r)=>{const f=join(APP,q.url==="/"?"index.html":q.url);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{"content-type":{".html":"text/html",".js":"text/javascript",".css":"text/css",".woff2":"font/woff2"}[extname(f)]??"application/octet-stream"});r.end(fs.readFileSync(f));});await new Promise(o=>srv.listen(0,o));
const b=await chromium.launch({executablePath:"/opt/pw-browsers/chromium"});const pg=await(await b.newContext({viewport:{width:1600,height:900}})).newPage();pg.on("pageerror",e=>console.log("ERR",e.message));await pg.goto(`http://localhost:${srv.address().port}/`);await pg.waitForFunction(()=>window.ready,{timeout:20000});
fs.mkdirSync("/tmp/ml-qa-text-shots",{recursive:true});
for(const d of process.argv.slice(2)){const it=JSON.parse(fs.readFileSync(d+"/item.json"));const rd=f=>fs.existsSync(d+"/"+f)?fs.readFileSync(d+"/"+f,"utf8"):"";
const parts=l=>{const o=l==="en"?it:it.translations["hi-Latn"];const x=l==="en"?"":".hg";return[[`statement ${l}`,rd(`statement${x}.md`)],[`rest ${l}`,[o.input_format,o.output_format,...Object.values(o.statement_rules??{}),...(o.hints??[]),o.constraints].filter(s=>typeof s==="string").join("\n\n")],[`editorial ${l}`,rd(`editorial${x}.md`)]];};
for(const w of [620,340]){const f=[];for(const l of ["en","hg"]){await pg.evaluate(([p,w])=>window.show(p,w,"light"),[parts(l),w]);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(30);f.push(...await pg.evaluate(()=>window.lint()));if(w===620&&l==="en")await pg.locator(".part").first().screenshot({path:`/tmp/ml-qa-text-shots/${it.slug}.png`});}
if(f.length)console.log(it.slug,w,"\n   "+f.join("\n   "));}}
await b.close();srv.close();
