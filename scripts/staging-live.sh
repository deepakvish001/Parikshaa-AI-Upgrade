#!/bin/bash
# How much of each folder of content/launch is live on staging, asked of the site itself (no database, so no
# permission prompt), and the last content import. Problems kept for stage tests and contests are not in the site's
# list, so a finished stage shows a little under its whole.
R=deepakvish001/Parikshaa-AI-Upgrade; ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; OUT="$(mktemp)"; trap 'rm -f "$OUT"' EXIT; date -u
gh api "repos/$R/actions/workflows/content-import.yml/runs?per_page=1" --jq '.workflow_runs[]|"import \(.id) \(.status) \(.conclusion) since \(.created_at)"'
for i in 1 2 3 4; do curl -s --compressed -m 40 -o "$OUT" -w '%{http_code}\n' "https://staging.parikshaa.org/api/practice/demo/problems?textLang=en" | grep -q 200 && break; sleep 4; done
node -e '
const fs=require("fs"),L=process.argv[2]+"/content/launch/";const live=new Set(JSON.parse(fs.readFileSync(process.argv[1])).problems.map(p=>p.slug));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(e.name==="solutions"||e.name==="starters"?[]:walk(d+"/"+e.name)):e.name==="item.json"?[d]:[]);
const out=[];for(const s of fs.readdirSync(L)){let n=0,l=0;for(const d of walk(L+s)){const g=d.split("/").at(-1);if(d.endsWith("/lesson"))continue;n++;if(live.has(g))l++}if(n)out.push([s,l,n])}
out.sort((a,b)=>a[0].localeCompare(b[0],"en",{numeric:true}));console.log("live in all",live.size);console.log(out.map(([s,l,n])=>s+" "+l+"/"+n).join("  "))' "$OUT" "$ROOT"
