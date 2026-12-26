(function(){
var d=document,R=d.documentElement,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var still=matchMedia("(prefers-reduced-motion:reduce)").matches,T=112;
/* a person from behind. n: what is on the back, L: leg length, c: pose classes */
var ARM='<path class="cut" d="M-11.500 21V52a11.500 11.500 0 0 0 23 0V21Z"/><path class="j" d="M-8 24V0A8 8 0 0 1 8 0V24Z"/><path class="b" d="M-7.500 27.500V51a7.500 7.500 0 0 0 15 0V27.500Z"/>';
function P(n,L,c){L=Math.max(L||80,48);var b=T,H=L+b,f=H-10,t=String(n==null?"":n);
function leg(s){return'<path class="b" d="M'+s*28+' '+(b+3.6)+'H'+-s+'V'+(b+17)+'H'+s*2.6+'L'+s*4+' '+(f-3.6)+'H'+s*25+'ZM'+s*3.6+' '+f+'H'+s*25+'q'+s*3+' 0 '+s*3+' 4V'+H+'H'+s*3.600+'Z"/>'}
return '<svg class="p '+(c||"")+'" viewBox="-54 0 108 '+H+'" style="--L:'+L+';--H:'+H+'" aria-hidden="true"><g class="legs">'+leg(-1)+leg(1)+'</g>'
+'<path class="b lap" d="M0 '+(H-25)+'H34Q53 '+(H-22)+' 54 '+(H-9)+'Q54 '+H+' 44 '+H+'H-44Q-54 '+H+' -54 '+(H-9)+'Q-53 '+(H-22)+' -34 '+(H-25)+'Z"/>'
+'<g class="up"><path class="b" d="M-7.500 30H7.500V41H-7.500Z"/><circle class="b" cx="0" cy="19" r="19"/>'
+'<path class="j" d="M-11 42.500Q0 48 11 42.500L32 48.400L30.500 72L28 '+b+'H-28L-30.500 72L-32 48.400Z"/><path class="cut" d="M-29 '+b+'h58v3.600h-58Z"/>'
+'<g class="aL">'+ARM+'</g><g class="aR">'+ARM+'</g>'
+(n==="tick"?'<path class="tk" d="M-15 77l11 11 20-23"/>':'<text class="'+(t.length>1?"t2":"")+'" x="-1" y="'+(t.length>1?93:96)+'">'+t+'</text>')+'</g></svg>'}
window.P=P;
$$("[data-p]").forEach(function(e){var a=e.dataset.p.split("|");e.innerHTML=P(a[0],+a[1]||70,a[2])+e.innerHTML});
var I={find:'<path d="M10 1a9 9 0 0 1 7.3 14.2l6 6-2.6 2.6-6-6A9 9 0 1 1 10 1Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"/>',back:'<path d="M12 2v7h11v6H12v7L1 12Z"/>',sun:'<path d="M12 1a11 11 0 1 1 0 22Zm-2 0v22A11 11 0 0 1 10 1Z"/>',close:'<path d="m5 2 7 7 7-7 3 3-7 7 7 7-3 3-7-7-7 7-3-3 7-7-7-7Z"/>',tick:'<path d="m3 11 6 6L21 4l3 3L9 23 0 14Z"/>'};
$$("[data-i]").forEach(function(e){e.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true">'+I[e.dataset.i]+"</svg>")});
/* difficulty: one, two, three people and the word */
function D(w){var k={Easy:1,Medium:2,Hard:3}[w],s="";for(var i=0;i<k;i++)s+='<path d="M'+(i*15+6.5)+' 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM'+(i*15)+' 17v-4q0-4 4-4h5q4 0 4 4v4Z"/>';return'<span class="diff"><svg viewBox="0 0 '+(k*15-2)+' 17" aria-hidden="true">'+s+"</svg>"+w+"</span>"}
window.D=D;$$("[data-d]").forEach(function(e){e.innerHTML=D(e.dataset.d)});
/* theme, search, more, ground */
$$("[data-theme-btn]").forEach(function(b){b.onclick=function(){R.dataset.theme=R.dataset.theme==="dark"?"light":"dark"}});
function dlg(t,h){var x=d.createElement("dialog");x.setAttribute("aria-label",t);x.innerHTML='<header><h2>'+t+'</h2><button class="ico" aria-label="Close"><svg viewBox="0 0 24 24">'+I.close+'</svg></button></header><div class="body">'+h+"</div>";d.body.append(x);$(".ico",x).onclick=function(){x.close()};x.onclick=function(e){if(e.target===x)x.close()};x.onclose=function(){x.remove()};x.showModal();return x}
var ALL=[["Two poles and a rain sheet","Problem, Medium","problem.html"],["Valid brackets","Problem, Easy","today.html"],["Stack: the LIFO idea","Lesson","today.html"],["Two pointers: O(n) with two fingers","Lesson","today.html"],["Weekly Round 13","Contest","today.html"],["Interview 75","Sheet","landing.html#get"],["Study plan","More","today.html"],["Revision","More","today.html"]];
function rows(a){return a.map(function(r){return'<li><a href="'+r[2]+'">'+r[0]+"<span>"+r[1]+"</span></a></li>"}).join("")}
$$("[data-find]").forEach(function(b){b.onclick=function(){var x=dlg("Search",'<label class="sr-only" for="fq">Search</label><input id="fq" placeholder="A lesson, a problem, a sheet" autocomplete="off"><ul></ul>'),i=$("input",x),u=$("ul",x);function go(){var a=ALL.filter(function(r){return(r[0]+r[1]).toLowerCase().indexOf(i.value.trim().toLowerCase())>-1}).slice(0,6);u.innerHTML=rows(a)||'<li style="padding:18px 0 0">Nothing with that name. Try one word of the title.</li>'}i.oninput=go;go();i.focus()}});
$$("[data-more]").forEach(function(b){b.onclick=function(){dlg("More",'<nav class="plan" aria-label="More">'+["Revision","Study plan","Achievements","Roadmap","Blog","Help"].map(function(n){return'<a href="#">'+n+"</a>"}).join("")+"</nav>")}});
$$("[data-ground]").forEach(function(b){b.onclick=function(){dlg("Go to",$("template#plan").innerHTML)}});

/* links to screens that are not drawn yet answer in one line */
function nim(m){var o=$(".nim");if(o)o.remove();var x=d.createElement("p");x.className="nim";x.setAttribute("role","status");($("dialog[open]")||d.body).append(x);x.textContent=m||"This page is not in the mock.";clearTimeout(nim.t);nim.t=setTimeout(function(){x.remove()},2400)}
d.addEventListener("click",function(e){var a=e.target.closest('a[href="#"],[data-nim]');if(a){e.preventDefault();nim(a.dataset.nim)}});

/* landing: the line plays the two pointers once */
var hero=$(".hero");if(hero){(function(){
var A=[2,5,7,11,14,18,23],S=[[0,6,"too big, r moves left"],[0,5,"too small, l moves right"],[1,5,"too big, r moves left"],[1,4,"too small, l moves right"],[2,4,"found"]],t=[];
var line=$(".line"),wl=$("#wl"),wr=$("#wr"),say=$(".say div"),score=$(".score");
line.innerHTML=A.map(function(v){return"<div>"+P(v,Math.round(64+(v-2)*3.15))+"</div>"}).join("");
wl.innerHTML=P("l",66,"bib");wr.innerHTML=P("r",66,"bib");var ps=$$(".p",line);
function show(k){var s=S[k],l=s[0],r=s[1],end=k===4;
ps.forEach(function(p,i){p.setAttribute("class","p"+(i<l||i>r||(end&&i>l&&i<r)?" sit":"")+(end&&(i===l||i===r)?" arm win":""))});
wl.style.transform="translateX("+l*100+"%)";wr.style.transform="translateX("+r*100+"%)";
wl.firstChild.setAttribute("class","p bib"+(end?" holdR":""));wr.firstChild.setAttribute("class","p bib"+(end?" holdL":""));
say.innerHTML="<b>"+A[l]+" + "+A[r]+" = "+(A[l]+A[r])+"</b>"+s[2];score.textContent=end?"Done in 5 checks, not 21.":"Check "+(k+1)}
function play(){t.forEach(clearTimeout);t=[];if(still)return show(4);show(0);S.forEach(function(_,k){if(k)t.push(setTimeout(show,k*1250,k))})}
$("#replay").onclick=play;if(still)show(4);else{show(0);setTimeout(play,900)}
})()}

/* login */
var form=$("#auth");if(form){(function(){
var crowd=$(".crowd"),m=matchMedia("(max-width:1100px)"),L=[62,84,74,96,70,88,60];
function line(){var k=[0,1,2,4].map(function(i){return P(i+1,L[i]+10)});if(m.matches)k.splice(3,0,'<div class="you">You</div>');crowd.innerHTML=k.join("");
if(!m.matches)$$(".p",crowd).forEach(function(p,i){p.style.left=i<3?[10,226,442][i]+"px":"max(100% - 174px,1158px)"})}
line();m.onchange=line;
function mode(){var up=location.hash==="#signup";$$("[data-up]").forEach(function(e){e.hidden=(e.dataset.up==="1")!==up});$$(".sw a").forEach(function(a,i){if((i===1)===up)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});$$(".err").forEach(function(e){e.textContent=""});$$("input",form).forEach(function(i){i.removeAttribute("aria-invalid")});d.title=(up?"Make your account":"Sign in")+" | Parikshaa"}
addEventListener("hashchange",mode);mode();
form.onsubmit=function(e){e.preventDefault();var up=location.hash==="#signup",bad=null;[["name","Write your name."],["email","Write your email."],["pw",up?"Choose a password of 12 characters or more.":"Write your password."]].forEach(function(r){var i=$("#"+r[0]);if(r[0]==="name"&&!up)return;var no=!i.value.trim()||(r[0]==="email"&&i.value.indexOf("@")<1)||(r[0]==="pw"&&up&&i.value.length<12);$("#e-"+r[0]).textContent=no?r[1]:"";if(r[0]==="pw"&&up)$(".hint").hidden=no;i.setAttribute("aria-invalid",no);if(no&&!bad)bad=i});if(bad)bad.focus();else location.href="today.html"}
})()}

/* today: the queue */
var q=$("#queue");if(q){(function(){
var K=[["2","Two poles and a rain sheet","Problem",30,"Medium",92],["3","Valid brackets","Problem",35,"Easy",80],["4","Revise: two pointers","Revision",15,"",98],["5","Update my resume","Own task",25,"",74]];
$(".track").innerHTML=Array(21).join(0).split("").map(function(_,i){return i<12?"<i></i>":'<i class="no"></i>'}).join("");
function meta(k){return(k[4]?k[2]+", "+k[4].toLowerCase():k[2])+", "+k[3]+" min"}
var gone="Stack: the LIFO idea",n=1;
function draw(){var k=K[0],two=k&&k[0]==="2",w="";
for(var i=1;i<4;i++)w+='<li class="q w n'+i+'"'+(K[i]?">"+P(K[i][0],K[i][5])+'<div class="lab"><p class="t">'+K[i][1]+'</p><p class="m">'+meta(K[i])+"</p></div>":' aria-hidden="true"><i class="spot"></i><div class="lab"></div>')+"</li>";
q.innerHTML='<div class="q gone"><i class="spot"></i><div class="lab"><p class="t">'+gone+'</p><p class="m">Done</p></div></div>'
+(k?'<div class="q now" aria-hidden="true">'+P(k[0],k[5],"arm")+'<div class="lab"><p class="t">Now</p><p class="m">Task '+k[0]+" of 5</p></div></div>":'<div class="q now" aria-hidden="true">'+P("tick",88,"arm")+"</div>")
+'<article class="plate"><div class="pz"><h2>'+(k?k[1]:"All done today.")+"</h2>"+(k?'<p class="m"><span>'+k[2]+"</span>"+(k[4]?D(k[4]):"")+"<span>"+k[3]+" min</span></p>":'<p class="try m">The line is empty. Come back tomorrow.</p>')+(two?'<p class="try">Last try: wrong answer on sample 1</p><p class="gain">Accepted gives 15 coins</p>':"")
+'</div><div class="go">'+(k?'<a class="btn" href="'+(two?"problem.html":"#")+'">Start</a><button class="btn b2" id="done">Mark done</button>':'<a class="btn" href="problem.html">Practice more</a>')+'</div></article><ol class="rest" aria-label="Waiting">'+w+"</ol>";
var m=K.reduce(function(a,k){return a+k[3]},0);$("#sum").textContent=n+" done, "+(K.length?K.length+" left, about "+m+" min":"nothing left");
var b=$("#done");if(b)b.onclick=fin}
var E={duration:280,easing:"cubic-bezier(.3,.7,.2,1)"};
function fin(){var now=$(".q.now"),old=$$(".rest .p").map(function(p){return p.getBoundingClientRect()});
function next(){gone=K.shift()[1];n++;draw();var s=$("#done")||$(".go .btn");s&&s.focus({preventScroll:true});if(still)return;
[$(".q.now .p")].concat($$(".rest .p")).forEach(function(p,i){var o=old[i];if(!p||!o)return;var n=p.getBoundingClientRect();p.animate([{transformOrigin:"0 100%",transform:"translate("+(o.left-n.left)+"px,"+(o.bottom-n.bottom)+"px) scale("+o.width/n.width+")"},{transformOrigin:"0 100%",transform:"none"}],E)});
$$(".track i")[11].animate([{transform:"skewX(-14deg)"},{transform:"skewX(-14deg) scaleY(.45)"},{transform:"skewX(-14deg)"}],E)}
if(still)return next();$("#done").disabled=true;$(".p",now).setAttribute("class","p armL arm");setTimeout(function(){now.animate([{transform:"none"},{transform:"translateX(-440px)"}],{duration:280,easing:"ease-in",fill:"forwards"}).onfinish=next},240)}
draw()})()}

/* problem */
var W=$(".work");if(W){(function(){
var CODE="import sys\ndata = sys.stdin.buffer.read().split()\nn = int(data[0])\nh = [int(x) for x in data[1:1 + n]]\nl, r = 0, n - 1\nbest = 0\nwhile l < r:\n    best = max(best, (r - l) * min(h[l], h[r]))\n    if h[l] > h[r]:\n        l += 1\n    else:\n        r -= 1\nprint(best)";
var ta=$("textarea"),pre=$(".buf pre"),ol=$(".pane ol"),tests=$(".tests"),pic=$(".pic");ta.value=CODE;
function paint(){var v=ta.value;pre.innerHTML=v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\b(import|for|in|while|if|else|print|int|max|min)\b/g,"<b>$1</b>")+"\n ";ol.innerHTML=v.split("\n").map(function(_,i){return"<li>"+(i+1)+"</li>"}).join("")}
ta.oninput=paint;paint();
ta.onkeydown=function(e){if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();ta.setRangeText("    ",ta.selectionStart,ta.selectionEnd,"end");paint()}};
/* the row of poles. m: one metre along, u: one metre up; the phone gets its own drawing so that the words stay readable */
var mq=matchMedia("(max-width:1100px)"),cur="idle";
function poles(s){var h=[3,8,1,2,8,4],f=mq.matches,m=f?57:96,u=f?17:16,x0=f?52:84,w=f?390:648,g=8*u+6,X=function(i){return x0+i*m},ac=s==="accepted",wr=s==="wrong"||s==="sbad",e=f?4:6;
function box(l,r,v,c){return'<rect class="'+c+'" x="'+X(l)+'" y="'+(g-v*u)+'" width="'+(r-l)*m+'" height="'+v*u+'"/>'}
var o='<svg class="poles" viewBox="0 0 '+w+" "+(g+28)+'" role="img" aria-label="'+(ac?"The sheet hangs on poles 2 and 5: 3 times 8 is 24":wr?"Your code answered with poles 1 and 6: 5 times 3 is 15. Poles 2 and 5 hold 24":"Poles 1 and 6, the widest pair, hold 5 times 3, 15")+'"><path class="fl" d="M0 '+(g+2)+"H"+w+'"/>';
o+=ac?box(1,4,8,"sheet"):box(0,5,3,"sheet");if(wr)o+='<rect class="dash" x="'+(X(1)+e+3)+'" y="'+(g-8*u+2)+'" width="'+(3*m-2*e-6)+'" height="'+(8*u-5)+'"/>';
h.forEach(function(v,i){o+='<rect class="pole" x="'+(X(i)-e)+'" y="'+(g-v*u)+'" width="'+2*e+'" height="'+v*u+'"/><text x="'+X(i)+'" y="'+(g+22)+'">'+v+"</text>"});
var ph=f?74:84,pw=ph*108/178;
function man(n,x,c){var k=ph/178;return P(n,66,"bib "+c).replace(/<svg [^>]*style="([^"]*)"[^>]*>/,'<g class="p bib '+c+'" style="$1" transform="translate('+(x+54*k)+" "+(g-ph)+") scale("+k+')">').replace("</svg>","</g>")}
o+=man("l",X(ac?1:0)-e-pw+(ac?0:2),ac?"":"holdR")+man("r",X(ac?4:5)+e-(ac?0:2),ac?"arm":"holdL");
function sum(x,y,n,w,c){return'<text class="big '+(c||"")+'" x="'+x+'" y="'+y+'">'+n+'</text><text class="'+(c?"sm":"")+'" x="'+x+'" y="'+(y+(c?16:22))+'">'+w+"</text>"}
o+=ac?sum(X(2.5),g-4*u-8,24,"3 × 8"):sum(X(.5),g-23,15,"5 × 3","mid")+(wr?sum(X(2.5),g-5.5*u,24,"3 × 8, expected"):"");
return o+"</svg>"}
var X9='<svg class="x" viewBox="0 0 24 24">'+I.close+"</svg>";
function ticks(f){var s="";for(var i=0;i<50;i++)s+='<i class="'+f(i)+'"></i>';return'<div class="ticks" aria-hidden="true">'+s+"</div>"}
function bad(t){return"<h2>Wrong answer on sample 1</h2><dl><div><dt>Input</dt><dd>6\n3 8 1 2 8 4</dd></div><div><dt>Your output</dt><dd class=\"out\">15</dd></div><div><dt>Expected</dt><dd class=\"out\">24</dd></div></dl>"}
var V={idle:[[1,2],"","<h2>50 tests in line</h2><p>Run tries the samples. Submit calls all 50.</p>","",function(){return""}],
wrong:[[1],"x",bad(),"The tests after it were not run.",function(i){return i?"":"bad"}],
sbad:[[1,2],"x",bad(),"Sample 2 fails too: your output 0, expected 9.",function(i){return i<2?"bad":""}],
sok:[[1,2],"arm","<h2>Both samples passed</h2><p>Submit calls all 50.</p>","",function(i){return i<2?"on":""}],
accepted:[["tick"],"arm",'<h2>50 of 50 tests passed</h2><p><b>+15 coins.</b> Comes back for revision on a later day.</p>',"",function(){return"on"}]};
function set(s,go){cur=s;var v=V[s];tests.dataset.s=s;pic.innerHTML=poles(s==="sok"?"accepted":s);
tests.innerHTML='<div class="two" aria-hidden="true">'+v[0].map(function(n,i){return"<div>"+P(n,n==="tick"?84:70+i*14,v[1]==="arm"?"arm":"")+(v[1]==="x"?X9:"")+"</div>"}).join("")+'</div><div class="say2">'+v[2]+'</div><div class="rk">'+(v[3]?"<p>"+v[3]+"</p>":"")+ticks(v[4])+(s==="accepted"?'<a class="btn" href="today.html">Back to Today</a>':"")+"</div>";
if(!go||still)return;
/* the students step out of the line first, the words follow: 700 ms in all */
var Z={duration:260,easing:"cubic-bezier(.3,.7,.2,1)",fill:"backwards"},late=s==="accepted"?480:280;
$$(".two>div",tests).forEach(function(e,i){e.animate([{transform:"translate(90px,-14px) scale(.6)",opacity:0},{transform:"none",opacity:1}],Z)});
$$(".two .x",tests).forEach(function(e){e.animate([{opacity:0,transform:"scale(.4)"},{opacity:1,transform:"none"}],{duration:160,delay:260,fill:"backwards"})});
$$(".ticks .on",tests).forEach(function(e,i){e.animate([{opacity:.15,transform:"skewX(-14deg) translateY(8px)"},{opacity:1,transform:"skewX(-14deg)"}],{duration:140,delay:i*8,fill:"backwards"})});
$(".say2",tests).animate([{opacity:0},{opacity:1}],{duration:180,delay:late,fill:"backwards"});var p=$(".rk p",tests);p&&p.animate([{opacity:0},{opacity:1}],{duration:180,delay:late,fill:"backwards"})}
mq.onchange=function(){set(cur)};
/* the code is right when it moves the shorter pole */
function right(){var v=ta.value;return/if\s+h\[l\]\s*<=?\s*h\[r\]\s*:\s*l\s*\+=\s*1/.test(v)||/if\s+h\[l\]\s*>=?\s*h\[r\]\s*:\s*r\s*-=\s*1/.test(v)}
$("#run").onclick=function(){tab("code");set(right()?"sok":"sbad",true)};$("#submit").onclick=function(){tab("code");set(right()?"accepted":"wrong",true)};
$$("[data-go]").forEach(function(b){b.onclick=function(){var t=$(".text"),e=$("#"+b.dataset.go);t.scrollTo({top:e.offsetTop-t.offsetTop-8,behavior:still?"auto":"smooth"})}});
function tab(t){W.dataset.tab=t;$$("[data-t]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.t===t)})}
$$("[data-t]").forEach(function(b){b.onclick=function(){tab(b.dataset.t)}});
var s0=(location.search.match(/state=(idle|wrong|accepted)/)||[])[1]||"idle";if(s0==="accepted"){ta.value=CODE.replace("if h[l] > h[r]","if h[l] < h[r]");paint()}tab(s0==="idle"?"text":"code");set(s0);
})()}

/* admin */
$$("[data-done]").forEach(function(b){b.onclick=function(){b.closest("li").classList.add("done");b.textContent=b.dataset.done;b.disabled=true}});
})();
