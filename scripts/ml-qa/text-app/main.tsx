import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { RichText } from "@web/learn/visuals.tsx";
import { loadMaths } from "@web/learn/maths-place.tsx";
import "@web/styles.css"; import "@web/learn/learn.css"; import "@web/learn/maths.css";
let root:any=null; const w=window as any;
w.show=(parts:[string,string][],width:number,theme:string)=>{document.documentElement.setAttribute("data-theme",theme);root?.unmount();root=createRoot(document.getElementById("root")!);
flushSync(()=>root.render(<div className="ln-app" style={{display:"grid",gridTemplateColumns:`repeat(${Math.min(parts.length,3)}, ${width}px)`,gap:16,padding:12,width:"max-content",height:"auto",gridTemplateRows:"none",gridTemplateAreas:"none",minHeight:0,alignItems:"start",background:"var(--bg)"}}>{parts.map(([n,t],i)=><div key={i} className="part" data-n={n} style={{width,minWidth:0}}><div style={{font:"11px monospace",opacity:.6}}>{n}</div><RichText source={t}/></div>)}</div>));};
w.lint=()=>{const out:string[]=[];for(const p of Array.from(document.querySelectorAll<HTMLElement>(".part"))){const c=p.cloneNode(true) as HTMLElement;c.querySelectorAll("code,pre").forEach(e=>e.remove());
 const t=c.textContent??"";for(const m of t.matchAll(/.{0,25}(\$|\\[a-zA-Z]+).{0,25}/g))out.push(`${p.dataset.n}: raw "${m[0]}"`);
 for(const f of Array.from(p.querySelectorAll<HTMLElement>("math, .lg-math"))){const x=f.textContent??"";if(/[\\{}_^]|undefined/.test(x)&&!/\{/.test(x))out.push(`${p.dataset.n}: odd "${x}"`);}
 for(const b of Array.from(p.querySelectorAll<HTMLElement>(".lg-math-block"))) if(b.scrollWidth>b.clientWidth+1)out.push(`${p.dataset.n}: block formula scrolls ${b.scrollWidth}>${b.clientWidth} "${(b.textContent??"").slice(0,40)}"`);
}return out;};
loadMaths().then(()=>{w.ready=true});
