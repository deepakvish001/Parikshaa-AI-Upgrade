import { CODE_FAMILY, FONT_CSS, TEXT_FAMILY } from "./public-fonts.js";
import { SCENE_CSS } from "./public-scene.js";

/** The outside pages' one stylesheet, written into each of them (public-html.ts): there is no other file to wait for. */

/** The most tabs a set has: what the stylesheet has a rule for. More groups than this are drawn one under another. */
export const TABS = 12;
export const PERIODS = [30, 60, 90] as const;
const nth = (rule: (i: number) => string) => Array.from({ length: TABS }, (_, i) => rule(i + 1)).join(",");

/**
 * The brand's own values (brand tokens.css and learn.css); public-html.test.ts holds them to it. `--band` is the ground
 * of every second section, `--card` a card's on whichever ground it stands.
 */
const TOKENS = `
:root{color-scheme:light dark;--page:#f6f6f4;--panel:#ffffff;--band:#ffffff;--sunk:#ececea;--line:#e2e2de;--line2:#c9c9c3;--ink:#0a0a0b;--ink2:#43444c;--ink3:#5c5e66;--pen:#2349e6;--penh:#1b3bc4;--on:#ffffff;--link:#1b3bc4;--soft:#ebefff;--penl:#bfcbfb;--gold:#ffd84d;--golds:#fff5c7;--ok:#0f6f33;--oks:#e4f5ea;--okl:#ade0bf;--cbg:#fbfbfa;--gut:#696b72;--kw:#1d41d4;--str:#0f6f33;--num:#a85a00;--com:#696b72;--grid:rgb(10 10 12/.05);--shadow:0 1px 2px rgb(10 10 12/.05),0 10px 28px -12px rgb(10 10 12/.18);--card:var(--panel)}
@media (prefers-color-scheme:dark){:root{--page:#000000;--panel:#101013;--band:#0b0b0d;--sunk:#1f1f24;--line:#2a2a2f;--line2:#3f3f46;--ink:#fafafa;--ink2:#c4c4cc;--ink3:#a3a3ad;--pen:#3b62f5;--penh:#2349e6;--link:#94a9ff;--soft:rgb(64 105 255/.16);--penl:rgb(118 146 255/.5);--golds:rgb(255 216 77/.14);--ok:#2ccf78;--oks:rgb(44 207 120/.13);--okl:rgb(44 207 120/.42);--cbg:#08080a;--gut:#85858f;--kw:#8fa6ff;--str:#6fe0a4;--num:#ffb454;--com:#8b8b95;--grid:rgb(255 255 255/.045);--shadow:0 16px 40px -18px rgb(0 0 0/.9)}}
`;

/** Widths of text are in `em`: a `ch` is the font's own, and would change as ours arrives. */
const BASE = `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{display:flex;flex-direction:column;min-height:100vh;margin:0;background:var(--page);color:var(--ink);font:400 16px/1.6 ${TEXT_FAMILY};overflow-wrap:break-word}
a{color:var(--link)}:is(a,button,summary,input,select,pre,.tbl):focus-visible{outline:2px solid var(--pen);outline-offset:2px;border-radius:6px}
.ic{flex:none;width:20px;height:20px}.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;background:var(--panel);padding:10px 14px;z-index:2}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.w{max-width:1160px;margin:0 auto;padding:0 20px}.narrow{max-width:760px}
h1,h2,h3{line-height:1.2;margin:0;text-wrap:balance}h1{font-size:clamp(32px,4.6vw,54px);line-height:1.1;font-weight:700}h2{font-size:clamp(25px,3vw,34px);font-weight:700}h3,.card h2,.card h3{font-size:17px;line-height:1.35;font-weight:600}
main{flex:1 0 auto;min-width:0}main section{padding:72px 0}main section.band{background:var(--band);border-block:1px solid var(--line);--card:var(--page)}
@media (prefers-color-scheme:dark){main section.band{--card:var(--panel)}}
.eye{color:var(--ink3);font-weight:600;margin:0 0 12px}.lead{color:var(--ink2);max-width:37em;font-size:18px}.lead p{margin:14px 0 0}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 20px;border-radius:8px;border:1px solid var(--line2);color:var(--ink);background:var(--panel);font:inherit;font-weight:600;line-height:1.3;text-align:center;text-decoration:none;cursor:pointer}.btn:hover{border-color:var(--ink3)}.btn.main{background:var(--pen);border-color:var(--pen);color:var(--on)}.btn.main:hover{background:var(--penh);border-color:var(--penh)}.btn.sm{min-height:40px;padding:6px 14px}
.card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;min-width:0}.card p{margin:8px 0 0;color:var(--ink2)}
.meta{color:var(--ink3);font-size:14.5px}
`;

const SHELL = `
header.top{border-bottom:1px solid var(--line);background:var(--panel)}header.top .w{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;padding-top:10px;padding-bottom:10px}
.brand{display:inline-flex;align-items:center;gap:9px;font-weight:650;color:var(--ink);text-decoration:none;min-height:40px;min-width:0;margin-right:auto}.brand svg{flex:none}
header nav{display:flex;flex-wrap:wrap;gap:0 6px}header nav a,.in{display:inline-flex;align-items:center;min-height:40px;color:var(--ink2);text-decoration:none;padding:0 8px;border-radius:8px}header nav a:hover,.in:hover{color:var(--ink);background:var(--sunk)}header nav a[aria-current]{color:var(--ink);font-weight:600}.acts{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
footer{border-top:1px solid var(--line);background:var(--panel);color:var(--ink2)}footer .w{padding-top:44px;padding-bottom:28px}footer nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:26px 30px}footer h2{font-size:15px;margin:0 0 4px;color:var(--ink)}footer ul{list-style:none;margin:0;padding:0}footer li a{display:inline-flex;align-items:center;min-height:40px;color:var(--ink2);text-decoration:none}footer li a:hover{color:var(--ink);text-decoration:underline}.end{display:flex;margin-top:30px;padding-top:18px;border-top:1px solid var(--line)}
@media (max-width:700px){header.top .w{column-gap:8px}header nav{order:3;width:100%;margin-left:-8px}header.top .brand{flex:1 1 0;min-width:min-content;line-height:1.15}.acts{gap:4px}.in{padding:0 6px}.acts .btn{padding:6px 11px;font-size:15px}}
`;

/** Cards that fill their row, however many: the server gives each its width out of twelve (`widths` in public-html.ts). */
const LANDING = `
.fill{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}.c3{grid-column:span 3}.c4{grid-column:span 4}.c6{grid-column:span 6}.c12{grid-column:span 12}
.it{display:flex;flex-direction:column;padding:22px}.it p{font-size:15px;line-height:1.55;margin-top:6px}.go{transition:border-color .16s}.go:hover{border-color:var(--penl)}.top2{display:flex;align-items:center;justify-content:space-between;color:var(--ink3)}.tile{display:grid;place-items:center;width:40px;height:40px;margin-bottom:16px;border-radius:8px;background:var(--soft);color:var(--link)}.top2>.ic{width:18px;height:18px;margin-bottom:16px}.go:hover .top2>.ic{color:var(--link)}
.all{color:inherit;text-decoration:none}.all:after{content:"";position:absolute;inset:0;border-radius:12px}.all:focus-visible{outline:0}.all:focus-visible:after{outline:2px solid var(--pen);outline-offset:2px}.go p a{position:relative}
.hero{display:grid;gap:40px;align-items:center}.hero .lead{font-size:19px}
.brief{margin-top:56px}.brief .card{display:flex;gap:14px;padding:18px}.brief .ic{margin-top:2px;color:var(--link)}.brief :is(h2,h3){font-size:16px}.brief p{font-size:14.5px;line-height:1.5;margin-top:2px}
.scene{--lh:27px;min-width:0;border:1px solid var(--line2);border-radius:14px;background:var(--panel);box-shadow:var(--shadow);overflow:hidden;font-size:14px;line-height:1.5}
.bar{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px;padding:9px 16px;border-bottom:1px solid var(--line);color:var(--ink3);font-size:13px}.bar span:first-child{color:var(--ink);font-family:${CODE_FAMILY}}
.stage{display:grid;grid-template-columns:minmax(0,1fr)}.code{position:relative;padding:14px 0;background:var(--cbg)}.code pre{position:relative;margin:0;padding:0 14px 0 0;border-radius:0;background:none;font-size:13.5px;line-height:var(--lh);overflow:hidden}.lit{position:absolute;left:0;right:0;top:14px;height:var(--lh);background:var(--golds);box-shadow:inset 3px 0 var(--gold)}
.state{padding:18px 16px;border-top:1px solid var(--line);background:linear-gradient(var(--grid) 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,var(--grid) 1px,transparent 1px) 0 0/18px 18px}.steps{display:grid}.step{grid-area:1/1}.step p{margin:14px 0 0;color:var(--ink2);font-weight:500}.step i{font-style:normal}
.cells{display:flex;gap:8px}.cell{display:grid;justify-items:center;gap:4px;color:var(--ink3);font-size:13px}.cell b{display:grid;place-items:center;width:48px;height:44px;border:1.5px solid var(--line2);border-radius:6px;background:var(--panel);color:var(--ink);font-size:16px;font-weight:600}.cell.now{color:var(--link);font-weight:600}.cell.now b{border-color:var(--pen);background:linear-gradient(var(--soft),var(--soft)) var(--panel)}
.vars{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.var{display:inline-flex;gap:8px;padding:4px 10px;border:1px solid var(--line);border-radius:6px;background:var(--panel);font-family:${CODE_FAMILY};font-size:13px}.var i{color:var(--ink3)}.var b{font-weight:400}.var.hot{border-color:var(--penl);background:linear-gradient(var(--soft),var(--soft)) var(--panel)}
.done{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:11px 16px;border-top:1px solid var(--line);color:var(--ink3);font-size:13.5px}.done b{color:var(--ink);font-family:${CODE_FAMILY};font-weight:400}.verdict{display:inline-flex;align-items:center;gap:7px;margin-right:auto;padding:3px 11px 3px 7px;border:1px solid var(--okl);border-radius:6px;background:var(--oks);color:var(--ok);font-weight:600}.verdict .ic{width:17px;height:17px}
.proof{display:flex;flex-wrap:wrap;gap:20px 64px;align-items:baseline}.proof p{margin:0;color:var(--ink2)}.proof strong{display:block;color:var(--ink);font-size:36px;line-height:1.2;font-variant-numeric:tabular-nums}
.rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:28px 0 0;padding:0;list-style:none}.rows.lone>li:last-child:nth-child(odd){grid-column:1/-1}.rows li{display:flex;align-items:center;gap:14px;padding:16px 18px}.rows .tile{margin:0;flex:none}.rows .grow{flex:1;min-width:0}.rows p{margin:2px 0 0;font-size:14.5px;line-height:1.5}
.work{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);margin-top:32px;border:1px solid var(--line2);border-radius:14px;background:var(--panel);box-shadow:var(--shadow);overflow:hidden}.work>div{min-width:0}.work .ask{padding:22px;border-right:1px solid var(--line)}.work .ask>p{color:var(--ink2);margin:8px 0 0}.ask dl{margin:18px 0 0}.ask dl+dl{margin-top:14px}.io>div{display:grid;grid-template-rows:auto 1fr;min-width:0}dl.io{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.io dt{color:var(--ink3);font-size:13.5px}.io dd{margin:4px 0 0;padding:8px 12px;border-radius:8px;background:var(--sunk);font:14px/1.5 ${CODE_FAMILY};white-space:pre-line}
.work .mine{display:flex;flex-direction:column}.work .ask dl:last-child{margin-bottom:0}.mine pre{flex:1;margin:0;border-radius:0;background:var(--cbg);padding:14px 16px 14px 0;font-size:13.5px;line-height:1.7}.work>.result{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;padding:14px 22px;border-top:1px solid var(--line)}.result p{display:flex;align-items:center;gap:7px;margin:0 auto 0 0;color:var(--ok);font-weight:600}.result ul{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none;font-size:14px}.result li{display:flex;flex-wrap:wrap;gap:2px 10px;padding:8px 12px;border:1px solid var(--okl);border-radius:8px;background:var(--oks);color:var(--ink)}.result li>span{color:var(--ink2)}
.pair{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);gap:24px 56px;align-items:start}.note{max-width:37em;border-left:3px solid var(--gold);padding-left:26px;color:var(--ink2);font-size:18px;line-height:1.65}.note p{margin:0 0 18px}.note p:last-child{margin:0;color:var(--ink);font-weight:600}
.slab{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 40px;align-items:center;padding:34px 36px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.slab .btns{margin:0}
main section.last{background:#2349e6;color:#ffffff;--pen:#ffffff;border:0}.last .w{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:30px;align-items:center}.last h2{font-size:clamp(30px,4.4vw,48px);line-height:1.12}.last :is(.lead,.eye,.lead a){color:#ebefff}.last .btn{background:transparent;border-color:#bfcbfb;color:#ffffff}.last .btn.main{background:#ffffff;border-color:#ffffff;color:#1b3bc4}.last .btn.main:hover{background:#ebefff}.tick{width:200px;height:170px}
`;

const PARTS = `
pre,code{font-family:${CODE_FAMILY};font-size:14px}pre{background:var(--sunk);border-radius:8px;padding:14px;overflow:auto;margin:16px 0}code{background:var(--sunk);border-radius:4px;padding:1px 5px;overflow-wrap:anywhere}pre code{background:none;padding:0;overflow-wrap:normal}
pre,.io dd,.var,.bar span{font-variant-ligatures:none}.kw{color:var(--kw)}.str{color:var(--str)}.num2{color:var(--num)}.com{color:var(--com);font-style:italic}:is(.code,.mine) pre{counter-reset:n}.ln:before{counter-increment:n;content:counter(n);display:inline-block;width:2.6em;padding-right:1.1em;text-align:right;color:var(--gut)}
fieldset{border:0;margin:0;padding:0;min-width:0}.cats>label{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;margin:0 8px 8px 0;border:1px solid var(--line2);border-radius:8px;cursor:pointer;font-weight:600}.cats>input{position:absolute;opacity:0}.cats>input:checked+label,.cats>input:checked+label .meta{color:var(--page)}.cats>input:checked+label{background:var(--ink);border-color:var(--ink)}.cats>input:focus-visible+label{outline:2px solid var(--pen);outline-offset:2px}
.tabs{margin-top:26px}.tabs .panel>.tag{margin-top:18px}.days,.none{display:none}
.side .cats>label{display:flex;flex-wrap:wrap;gap:0 10px;justify-content:space-between;margin:0 0 8px;padding:8px 14px}.side{display:grid;grid-template-columns:240px minmax(0,1fr);gap:12px 32px;align-items:start}.side .tbl,.side .faq{margin-top:0}
@supports selector(:has(*)){${nth((i) => `.tabs:has(>.cats:first-child>input:nth-of-type(${i}):checked)>.panels>.panel:not(:nth-of-type(${i}))`)},${nth((i) => `.cmp:has(>.cats>input:nth-of-type(${i + 1}):checked) tbody:not(:nth-of-type(${i}))`)}{display:none}.tabs .panel>.tag{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.days{display:block}${PERIODS.map((d) => `.asks:has(#d${d}:checked) .rows>li:not(.d${d}){display:none}.asks:has(#d${d}:checked) .n${d}{display:block}`).join("")}}
.tbl{overflow-x:auto;margin-top:22px}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top}thead th{font-size:14px;color:var(--ink3)}tbody th{font-weight:500}tbody th[scope=rowgroup]{font-weight:700;padding-top:24px}.num{text-align:right;font-variant-numeric:tabular-nums}.md-c{text-align:center}.plus{background:var(--soft)}td .ic{color:var(--ok);vertical-align:-4px}td .no{color:var(--ink3)}
.faq details{border-bottom:1px solid var(--line)}.faq details:first-of-type{border-top:1px solid var(--line)}.faq summary{display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;padding:16px 4px;font-weight:600;min-height:44px;list-style:none}.faq summary::-webkit-details-marker{display:none}.faq summary:after{content:"";flex:none;width:9px;height:9px;margin:-5px 5px 0 0;border:solid var(--ink3);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .16s}.faq [open]>summary:after{margin-top:5px;transform:rotate(225deg)}.faq summary:hover{color:var(--link)}.faq details>div{padding:0 4px 18px;color:var(--ink2);max-width:41em}.faq details p{margin:0 0 8px}.faq .tag{margin:26px 0 6px;color:var(--ink3);font-size:15px}
.who{display:flex;align-items:center;gap:14px}.who .meta{margin:0}.ini{display:grid;place-items:center;flex:none;width:56px;height:56px;border-radius:8px;background:var(--soft);color:var(--link);font-size:24px;font-weight:700}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.chips a,.chips span{display:inline-flex;align-items:center;min-height:32px;padding:0 11px;border:1px solid var(--line2);border-radius:6px;color:var(--ink2);text-decoration:none;font-size:14px}.chips a[aria-current]{background:var(--ink);color:var(--page);border-color:var(--ink)}.filter a{min-height:40px}
.find{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0 18px}.find input,.find select{flex:1 1 220px;min-width:0;min-height:44px;padding:0 14px;border:1px solid var(--line2);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:36px;align-items:start}.posts{list-style:none;margin:16px 0 0;padding:0}.posts li{padding:20px 0;border-bottom:1px solid var(--line)}.posts .chips li{padding:0;border:0}.posts h3{font-size:20px;margin:8px 0 6px}.posts h3 a{color:var(--ink);text-decoration:none}.posts h3 a:hover{text-decoration:underline}.posts p{margin:0 0 8px;color:var(--ink2)}
.empty{margin-top:32px;padding:44px 24px;border:1px dashed var(--line2);border-radius:14px;text-align:center}.empty p{margin:8px 0 0;color:var(--ink2)}.empty .btns{justify-content:center;margin-top:20px}.empty h2{font-size:22px}
.text{max-width:42em}.text h2{font-size:26px;margin:38px 0 10px}.text h3{font-size:20px;margin:28px 0 8px}.text h4,.text h5{margin:22px 0 6px}.text p,.text li{overflow-wrap:anywhere}.text p{margin:0 0 16px}.text hr{border:0;border-top:1px solid var(--line);margin:28px 0}blockquote,.call{margin:20px 0;padding:14px 18px;border-left:3px solid var(--line2);background:var(--panel)}.call{border-left-color:var(--pen)}.call-warning{border-left-color:var(--gold)}.call-t{font-weight:700;margin:0 0 4px!important}blockquote p:last-child,.call p:last-child{margin-bottom:0}
.price{font-size:32px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ink)!important}
`;

/** In order, widest first. A dry run and its state stand side by side wherever both fit. */
const WIDTHS = `
@media (min-width:900px){.hero{grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:48px}main section.first{padding-top:64px}}
@media (min-width:560px) and (max-width:899px),(min-width:1120px){.stage{grid-template-columns:minmax(0,1.28fr) minmax(0,1fr)}.state{border-top:0;border-left:1px solid var(--line)}}
@media (max-width:980px){.fill{grid-template-columns:repeat(2,minmax(0,1fr))}.fill>li{grid-column:auto}.fill>li:last-child:nth-child(odd){grid-column:1/-1}}
@media (max-width:760px){.work,.pair,.cols,.side{grid-template-columns:minmax(0,1fr)}.work .ask{border-right:0;border-bottom:1px solid var(--line)}.side .cats>label{display:inline-flex;margin-right:8px}main section{padding:52px 0}.brief{margin-top:36px}.tick{display:none}.last .w,.slab{grid-template-columns:minmax(0,1fr)}.slab{padding:24px}}
@media (max-width:620px){.fill,.rows{grid-template-columns:minmax(0,1fr)}.brief .card{padding:14px 16px}.it{padding:18px 18px 18px 74px}.it .tile{position:absolute;left:18px;top:18px;margin:0}.top2>.ic{position:absolute;right:18px;top:20px;margin:0}.go :is(h2,h3){padding-right:28px}.it p{margin-top:4px}}
@media (prefers-reduced-motion:reduce){*,:before,:after{transition:none!important}}
@media (max-width:360px){.code pre{font-size:12px}.w{padding:0 14px}.btns{gap:10px}.btns .btn{padding:8px 14px}th,td{padding:10px 8px}}
`;

export const PUBLIC_CSS = `${FONT_CSS}${TOKENS}${BASE}${SHELL}${PARTS}${LANDING}${SCENE_CSS}${WIDTHS}`.replace(/\n/g, "");
