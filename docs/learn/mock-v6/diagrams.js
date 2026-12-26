// Har chapter ke card ki chhoti drawing: sirf SVG, rang CSS se (--fig). viewBox 240 x 135.
{
const P=(d,c='')=>`<path d="${d}" class="${c}"/>`,R=(x,y,w,h,c='',r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`,O=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`,X=(x,y,t,c='')=>`<text x="${x}" y="${y}" class="${c}">${t}</text>`;
const N=n=>[...Array(n).keys()],ar=(x,y,X2,Y2,c='')=>{const a=Math.atan2(Y2-y,X2-x),q=(o)=>`${(X2-7*Math.cos(a+o)).toFixed(1)} ${(Y2-7*Math.sin(a+o)).toFixed(1)}`;return P(`M${x} ${y}L${X2} ${Y2}M${q(.5)}L${X2} ${Y2}L${q(-.5)}`,c)};
const cells=(v,y=54,w=26,on=[],x0)=>{const s=x0??120-v.length*(w+3)/2;return v.map((t,i)=>R(s+i*(w+3),y,w,w,on.includes(i)?'ff':'fs')+`<text x="${s+i*(w+3)+w/2}" y="${y+w/2+4.5}" ${on.includes(i)?'style="fill:var(--fig-bg)"':''}>${t}</text>`).join('')};
const bars=(h,on=[],w=17,b=104)=>{const s=120-h.length*(w+5)/2;return h.map((v,i)=>R(s+i*(w+5),b-v,w,v,on.includes(i)?'ff':'fs',3)).join('')+P(`M${s-8} ${b}H${s+h.length*(w+5)+3}`,'m')};
const net=(p,e,on=[],r=9)=>e.map(([a,b,c])=>P(`M${p[a]}L${p[b]}`,c||'m')).join('')+p.map((q,i)=>O(q[0],q[1],r,on.includes(i)?'ff':'fb')).join('');
const T7=[[120,28],[76,64],[164,64],[52,102],[98,102],[142,102],[188,102]],E7=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
const G6=[[62,44],[116,26],[178,42],[190,92],[126,108],[64,94]],EG=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,4],[1,4],[1,3]];
const grid=(n,m,s,on)=>{const x0=120-m*s/2,y0=67-n*s/2;return N(n*m).map(k=>{const r=k/m|0,c=k%m;return R(x0+c*s+1,y0+r*s+1,s-3,s-3,on(r,c)||'m',3)}).join('')};
const code=(l,x=52,y=36)=>R(x-14,y-16,240-2*(x-14),l.length*15+20,'fs',8)+l.map(([a,b,c],i)=>P(`M${x+a} ${y+i*15}h${b}`,c||'')).join('');
const D={
array:()=>cells([3,8,1,5,2,9],50,28,[1]),box:()=>R(46,46,58,50,'fs',7)+X(75,77,'42')+X(75,36,'age')+R(136,46,58,50,'fs',7)+X(165,77,"'A'")+X(165,36,'grade'),
prefix:()=>bars([14,24,32,48,60,76],[5])+P('M58 82L76 72 100 64 122 48 144 36 166 20','da'),prefix2d:()=>grid(5,7,20,(r,c)=>r<3&&c<4?'ff':r<3||c<4?'fs':''),
curve:()=>P('M28 104C52 104 52 40 78 44S104 92 126 82 150 22 176 26 200 74 214 66')+P('M126 104V82M176 104V26','da')+R(126,99,50,6,'ff',3)+O(176,26,4,'ff'),
two:()=>cells([2,5,7,11,14,18],42,28,[0,5])+ar(52,104,52,78)+ar(188,104,188,78)+X(52,121,'l')+X(188,121,'r'),
window:()=>cells([4,1,7,3,9,2,6],54,24)+`<rect x="77" y="46" width="85" height="40" rx="8" stroke-width="2.4"/>`+ar(168,102,198,102),
hash:()=>[['a',38],['b',67],['c',96]].map(([k,y])=>R(38,y-12,34,24,'fs')+X(55,y+5,k)).join('')+ar(74,38,140,96)+ar(74,67,140,38)+ar(74,96,140,67)+[38,67,96].map((y,i)=>R(144,y-12,60,24,i==1?'ff':'fs')).join(''),
sort:()=>bars([18,30,42,54,66,78]),sortm:()=>bars([52,26,70,40,18,60],[1,4])+P('M93 116C100 126 146 126 158 116','da'),
bs:()=>cells([1,3,5,7,8,9,12],34,24,[3])+P('M24 76H216','m')+P('M120 76H216')+ar(120,92,120,66)+P('M120 104H216M168 104V98M120 104V98M216 104V98','m'),
answer:()=>P('M30 92H210','m')+N(9).map(i=>O(38+i*20,92,6,i>4?'ff':'fb')).join('')+P('M108 38V108','da')+X(68,60,'no')+X(168,60,'yes'),
greedy:()=>[[34,26,46],[70,46,40],[88,26,54],[120,66,50],[150,26,52],[52,86,80],[178,86,30]].map(([x,y,w],i)=>R(x,y,w,13,[0,2,4].includes(i)?'ff':'fs')).join('')+P('M28 112H214','m'),
bits:()=>cells([1,0,1,1,0,1],28,24,[0,2,3,5])+X(120,74,'XOR')+cells([0,1,1,0,1,1],84,24,[1,2,4,5]),
clock:()=>O(120,67,44,'fs')+N(12).map(i=>{const a=i*Math.PI/6;return P(`M${120+38*Math.sin(a)} ${67-38*Math.cos(a)}L${120+44*Math.sin(a)} ${67-44*Math.cos(a)}`)}).join('')+P('M120 67V38M120 67L142 80')+O(120,67,3,'ff'),
rec:()=>N(4).map(i=>R(46+i*20,22+i*12,148-i*40,90-i*24,i==3?'ff':'fs',7)).join(''),rtree:()=>net(T7,E7,[0,1,3]),
subsets:()=>X(120,30,'{ }')+X(66,68,'{a}')+X(174,68,'{b}')+X(120,112,'{a, b}')+P('M108 38L78 54M132 38L162 54M76 76L104 98M164 76L136 98','m'),
board:()=>grid(4,4,25,(r,c)=>[1,3,0,2][r]==c?'ff':(r+c)%2?'fs':''),
merge:()=>cells([2,5,8],24,24,[0],34)+cells([3,4,9],24,24,[],126)+ar(74,56,104,78)+ar(166,56,136,78)+cells([2,3,4,5,8,9],86,24,[0]),
ptr:()=>R(38,48,54,40,'fs',7)+X(65,73,'0x3f')+ar(96,68,142,68)+R(146,48,54,40,'ff',7)+`<text x="173" y="73" style="fill:var(--fig-bg)">17</text>`,
list:()=>[26,92,158].map((x,i)=>R(x,52,46,32,i==0?'ff':'fs',6)+(i<2?ar(x+48,68,x+64,68):'')).join('')+P('M206 68h12M218 60v16'),
cycle:()=>net([[40,68],[80,68],[124,40],[172,48],[178,92],[130,102]],[[0,1,' '],[1,2,' '],[2,3,' '],[3,4,' '],[4,5,' '],[5,2,' ']],[2]),
revl:()=>[34,102,170].map(x=>O(x,60,15,'fs')).join('')+ar(84,60,52,60)+ar(152,60,120,60)+P('M34 82C50 112 154 112 170 82','da'),
stack:()=>P('M80 24V108H160V24','m')+[90,72,54].map((y,i)=>R(86,y,68,14,i==2?'ff':'fs')).join('')+ar(120,16,120,46),
queue:()=>P('M52 44H188M52 90H188','m')+[60,92,124,156].map((x,i)=>R(x,51,26,32,i==0?'ff':'fs')).join('')+ar(50,67,26,67)+ar(216,67,192,67),
mono:()=>bars([40,58,32,46,74,52],[1,4])+P('M91 40C100 22 142 14 152 26','da'),
heap:()=>net(T7.slice(0,6),E7.slice(0,5),[0],12)+[[9,120,28],[7,76,64],[8,164,64],[3,52,102],[5,98,102],[6,142,102]].map(([t,x,y])=>`<text x="${x}" y="${y+4.5}" ${t==9?'style="fill:var(--fig-bg)"':''}>${t}</text>`).join(''),
interv:()=>[[40,34,70],[84,56,62],[156,34,48],[60,78,36]].map(([x,y,w])=>R(x,y,w,12,'fs')).join('')+R(40,100,106,8,'ff')+R(156,100,48,8,'ff'),
ladder:()=>N(5).map(i=>R(44+i*31,98-i*17,27,12+i*17,i==4?'ff':'fs')).join('')+P('M181 30V12h18v10h-18'),
tree:()=>net(T7,E7,[0]),bst:()=>net(T7,E7,[0,1,4],12)+[[8,120,28],[3,76,64],[10,164,64],[1,52,102],[6,98,102],[9,142,102],[14,188,102]].map(([t,x,y])=>`<text x="${x}" y="${y+4.5}" ${[8,3,6].includes(t)?'style="fill:var(--fig-bg)"':''}>${t}</text>`).join(''),
level:()=>net(T7,E7,[1,2])+R(58,50,124,28,'da',14),lca:()=>net(T7,[[0,1,'m'],[0,2],[1,3,' '],[1,4,' '],[2,5],[2,6]],[1,3,4]),
trie:()=>net([[120,22],[82,52],[158,52],[58,84],[104,84],[158,84],[58,114]],[[0,1,' '],[0,2],[1,3,' '],[1,4],[2,5],[3,6,' ']],[6])+X(92,34,'c')+X(150,34,'d')+X(60,70,'a')+X(48,103,'t'),
graph:()=>net(G6,EG,[0]),bfs:()=>O(120,67,14,'ff')+O(120,67,30,'da')+O(120,67,50,'da')+[[148,56],[96,86],[112,38],[166,84],[76,44],[136,114]].map(([x,y])=>O(x,y,6,'fb')).join(''),
gridg:()=>grid(5,7,20,(r,c)=>(r==1&&c>0&&c<4)||(r==2&&c>1&&c<5)||(r==3&&c==3)?'ff':(r+c*3)%5==0?'fs':''),
bip:()=>[30,67,104].map(y=>O(74,y,10,'ff')+O(166,y,10,'fb')).join('')+P('M84 30L156 67M84 67L156 30M84 67L156 104M84 104L156 67','m'),
topo:()=>[40,93,146,199].map((x,i)=>O(x,67,11,i==0?'ff':'fb')+(i<3?ar(x+13,67,x+40,67):'')).join('')+P('M46 56C70 20 124 20 142 54M100 78C124 112 176 112 194 80','m'),
path:()=>net(G6,[...EG.slice(0,7),[0,1,' '],[1,3,' ']],[0,1,3])+X(88,28,'2')+X(162,64,'3'),
dsu:()=>net([[70,34],[46,86],[94,86],[168,34],[144,86],[192,86]],[[1,0,' '],[2,0,' '],[4,3,' '],[5,3,' ']],[0,3])+P('M82 28C104 14 134 14 156 28','da'),
mst:()=>net(G6,[...EG,[0,1,' '],[1,4,' '],[4,5,' '],[1,2,' '],[2,3,' ']],[]),
dp1:()=>cells([1,1,2,3,5,8],62,26,[5])+P('M134 58C140 36 166 36 176 56M163 58C168 48 174 48 178 56'),
dpg:()=>grid(4,6,24,(r,c)=>(r==0&&c<2)||(r==1&&c>0&&c<4)||(r==2&&c>2)||(r==3&&c==5)?'ff':'fs'),
knap:()=>P('M88 52H152L164 112H76Z','fs')+P('M104 52V40a16 16 0 0 1 32 0v12')+R(30,84,26,28,'fs')+R(186,92,20,20,'ff')+X(120,92,'W = 10'),
lcs:()=>N(5).map(i=>X(72+i*27,28,'ACGTC'[i])).join('')+N(4).map(i=>X(46,51+i*22,'AGTC'[i])).join('')+N(20).map(k=>{const r=k/5|0,c=k%5;return R(60+c*27,37+r*22,24,19,(r==0&&c==0)||(r==1&&c==2)||(r==2&&c==3)||(r==3&&c==4)?'ff':'fs',3)}).join(''),
lis:()=>P('M34 108H210','m')+[[44,88],[68,60],[92,78],[116,48],[140,66],[164,36],[190,24]].map(([x,y],i)=>O(x,y,5,[0,2,4,5,6].includes(i)?'ff':'fb')).join('')+P('M44 88L92 78 140 66 164 36 190 24','da'),
states:()=>O(70,67,22,'fs')+O(170,67,22,'fs')+P('M88 52C106 38 134 38 152 52M152 82C134 96 106 96 88 82')+X(70,71,'buy')+X(170,71,'sell'),
seg:()=>R(40,22,160,16,'fs')+[40,122].map((x,i)=>R(x,44,78,16,i?'fs':'ff')).join('')+[40,81,122,163].map((x,i)=>R(x,66,37,16,i==2?'ff':'fs')).join('')+N(8).map(i=>R(40+i*20.4,88,17,16,'fs',3)).join(''),
flow:()=>net([[36,67],[96,32],[96,102],[158,32],[158,102],[208,67]],[[0,1,' '],[0,2],[1,3,' '],[2,4],[1,4],[3,5,' '],[4,5]],[0,5]),
hull:()=>P('M52 88L78 36 142 24 192 62 168 108 92 112Z','fs')+[[52,88],[78,36],[142,24],[192,62],[168,108],[92,112]].map(p=>O(...p,4,'ff')).join('')+[[110,66],[132,82],[98,84],[148,58],[122,46]].map(p=>O(...p,3,'m')).join(''),
nim:()=>[[64,3],[120,5],[176,2]].map(([x,n])=>N(n).map(i=>O(x,102-i*17,7.5,i==n-1?'ff':'fs')).join('')).join('')+P('M34 114H206','m'),
matrix:()=>grid(3,3,30,(r,c)=>r==c?'ff':'fs')+P('M66 20H58V114H66M174 20H182V114H174'),
fail:()=>cells([...'ababac'],38,26,[0,1,2])+P('M105 70C100 100 60 100 48 72')+X(78,116,'prefix = suffix'),
venn:()=>O(98,67,38,'fs')+O(142,67,38,'fs')+X(76,72,'A')+X(164,72,'B')+X(120,72,'A∩B'),dice:()=>R(56,36,60,60,'fs',12)+[[72,52],[100,52],[86,66],[72,80],[100,80]].map(p=>O(...p,4,'ff')).join('')+R(134,48,50,50,'fs',10)+O(159,73,4.5,'ff'),
primes:()=>N(18).map(i=>{const n=i+2,x=48+i%6*29,y=30+(i/6|0)*32,p=[2,3,5,7,11,13,17,19].includes(n);return O(x,y+4,12,p?'ff':'m')+`<text x="${x}" y="${y+8.5}" style="font-size:12px${p?';fill:var(--fig-bg)':''}">${n}</text>`}).join(''),
loop:()=>P('M164 50A48 40 0 1 0 168 76')+P('M152 44L166 52 170 36')+X(120,72,'i++'),cond:()=>P('M120 22L160 52 120 82 80 52Z','fs')+X(120,57,'x > 0')+P('M80 52H48V96M160 52H192V96')+X(48,116,'no')+X(192,116,'yes'),
fn:()=>ar(28,67,72,67)+R(76,40,88,54,'fs',10)+X(120,72,'f(x)')+ar(168,67,212,67)+X(46,56,'x')+X(192,56,'y'),
str:()=>cells([...'level'],52,30,[0,4])+P('M62 48C80 20 160 20 178 48','da'),pat:()=>N(4).map(r=>N(r*2+1).map(c=>O(120+(c-r)*20,28+r*26,6,'ff')).join('')).join(''),
growth:()=>P('M40 18V108H208','m')+P('M42 106C120 102 150 80 166 20')+P('M42 106L200 50','m')+P('M42 106C70 92 120 88 204 86','da')+X(184,28,'n²')+X(212,56,'n'),
term:()=>R(40,24,160,88,'fs',9)+P('M40 42H200','m')+P('M56 60l10 8-10 8M74 76h34')+P('M56 94h70','m'),bug:()=>code([[0,60],[12,84,'m'],[12,50,'ff'],[0,30]])+P('M168 68l12 12M180 68l-12 12'),
code:()=>code([[0,48],[14,90,'m'],[14,64],[28,58,'m'],[0,20]]),cls:()=>R(70,22,100,92,'fs',8)+P('M70 46H170M70 78H170')+X(120,39,'Node')+X(120,67,'value')+X(120,101,'next()'),
inh:()=>R(90,20,60,28,'ff',6)+R(40,84,60,28,'fs',6)+R(140,84,60,28,'fs',6)+P('M70 84V66H170V84M120 66V50'),mem:()=>X(76,28,'stack')+X(166,28,'heap')+N(4).map(i=>R(50,36+i*19,52,16,i==0?'ff':'fs')).join('')+[[140,42,26],[172,62,22],[146,86,34]].map(([x,y,w])=>R(x,y,w,18,'fs')).join('')+ar(104,44,137,50),
maps:()=>[['k1',34],['k2',62],['k3',90]].map(([k,y],i)=>R(48,y-11,40,22,'fs')+X(68,y+4,k)+ar(92,y,122,y)+R(126,y-11,66,22,i==1?'ff':'fs')).join(''),
threads:()=>[36,66,96].map((y,i)=>P(`M34 ${y}H206`,'m')+[[40,40],[100,28],[150,44]].map(([x,w],k)=>R(x+i*12,y-7,w-i*4,14,(i+k)%3==0?'ff':'fs')).join('')).join(''),
timer:()=>O(92,70,38,'fs')+P('M92 70V46M92 70L108 78M86 26h12')+N(3).map(i=>P(`M150 ${50+i*20}h50`,'m')+P(`M150 ${50+i*20}h${[50,34,12][i]}`)).join(''),
note:()=>R(66,20,108,96,'fs',8)+[40,58,76,94].map((y,i)=>P(`M${i%2?96:84} ${y}h${[60,44,58,30][i]}`,i%2?'m':'')).join(''),
team:()=>[[84,44],[156,44],[120,34]].map(([x,y],i)=>O(x,y,13,i==2?'ff':'fs')+P(`M${x-20} ${y+38}c0-28 40-28 40 0`)).join('')+R(70,94,100,18,'fs'),
io:()=>code([[0,24],[34,24,'m'],[68,24]],70,46)+ar(120,84,120,110)+X(120,130,''),ask:()=>R(40,26,96,34,'fs',12)+P('M56 43h60','m')+R(104,74,96,34,'ff',12),
};
const M=[[/how-to-learn|process|behavio|revision-plan|practice-log|framework|playbook/,'note'],[/what-is-a-program|hello|setup|output-format/,'term'],[/errors|debug|stress|bug|tracing|self-testing/,'bug'],[/icpc-mock|team|icpc/,'team'],[/interview-basics|coding-interview|phone|onsite|communication/,'ask'],[/ladder|div2|mixed|blind|cf-800|contest|assessment|hard-interview/,'ladder'],[/variables|casting/,'box'],[/input|multiple-test|fast-io|reading/,'io'],[/overflow|big-int|precision/,'growth'],[/arithmetic|digit/,'fn'],[/if-else|logical|switch|decision/,'cond'],[/pattern-print/,'pat'],[/loop|while|break/,'loop'],
[/prefix-2d|difference/,'prefix2d'],[/prefix-sum/,'prefix'],[/kadane/,'curve'],[/two-pointers/,'two'],[/sliding-window/,'window'],[/matrix-exp|linear-alg/,'matrix'],[/two-d|matrix|2d/,'prefix2d'],[/meet-in/,'merge'],[/hash|frequency/,'hash'],[/quick/,'sortm'],[/merge-sort-tree|segment|persistent|sparse|fenwick|sqrt|offline|range/,'seg'],[/merge|cdq|divide-and/,'merge'],[/elementary-sort/,'sortm'],[/sort/,'sort'],[/on-answer|on-reals|advanced-search/,'answer'],[/binary-search/,'bs'],[/subset|bitmask-sub/,'subsets'],[/bitmask-dp|dp-bitmask|sos/,'bits'],[/bit|xor/,'bits'],[/modular|clock|crt|euler-phi|lucas/,'clock'],[/number-theory|sieve|mobius|primal|math-with/,'primes'],[/pruning|backtrack/,'board'],[/permut/,'cycle'],[/dp-from-rec|recursion-tree/,'rtree'],[/recursion|dohraao-found/,'rec'],
[/intervals$|sweep/,'interv'],[/dp-intervals|knuth/,'seg'],[/greedy/,'greedy'],[/tree-dp|dp-on-trees|rerooting/,'lca'],[/pointers-and-ref/,'ptr'],[/fast-slow|functional/,'cycle'],[/reversal/,'revl'],[/linked|doubly|lru|lists/,'list'],[/monotonic-stack/,'mono'],[/monotonic-deque/,'window'],[/expression/,'rtree'],[/stack-queue|queue|circular/,'queue'],[/memory-stack/,'mem'],[/stack/,'stack'],[/amort|complexity|constant-factor/,'growth'],[/priority|heap/,'heap'],[/trie|aho/,'trie'],[/bst|treap|ordered-set/,'bst'],[/level-order/,'level'],[/lca|paths|centroid|heavy|small-to|virtual-tree/,'lca'],[/tree/,'tree'],
[/bfs/,'bfs'],[/grid-g/,'gridg'],[/bipartite|matching|two-sat/,'bip'],[/topolog|dags|scc/,'topo'],[/dijkstra|bellman|shortest/,'path'],[/disjoint|dsu/,'dsu'],[/mst|spanning/,'mst'],[/flow|cut-model|min-cut/,'flow'],[/graph|bridge|euler-path|biconnected|block-cut/,'graph'],
[/dp-grid|profile|broken/,'dpg'],[/knapsack|subset-sum/,'knap'],[/lcs|edit-dist/,'lcs'],[/lis/,'lis'],[/state-machine|automata/,'states'],[/hull|geometry|slope/,'hull'],[/digit-dp|dp/,'dp1'],[/kmp|suffix|string-hash/,'fail'],[/manacher|palin|string|charact/,'str'],[/game/,'nim'],[/probab|expect|random/,'dice'],[/inclusion|combina|count|generating/,'venn'],[/interactive/,'ask'],[/fft/,'curve'],[/design|classes|structs|oop|deep-dive|from-scratch/,'cls'],[/container|library|iterator/,'maps'],[/concurr/,'threads'],[/function|generics|template/,'fn'],[/dynamic-arr|array/,'array'],[/invariant|constructive|observation|simul/,'dpg'],[/machine|clean|java|cpp|language|code/,'code'],
[/first prog/i,'term'],[/decision/i,'cond'],[/strings/i,'str'],[/memory|pointer/i,'mem'],[/inherit|interface|proto/i,'inh'],[/thread|async/i,'threads'],[/lambda|decorator/i,'fn'],[/collect|stl|dict|object/i,'maps'],[/error/i,'bug']];
window.diagram=k=>{const m=M.find(([r])=>r.test(k));return `<svg class="dg" viewBox="0 0 240 135" aria-hidden="true">${D[m?m[1]:'code']()}</svg>`};
window.diagramAll=()=>Object.keys(D).map(k=>`<div><svg class="dg" viewBox="0 0 240 135">${D[k]()}</svg>${k}</div>`).join('');
}
