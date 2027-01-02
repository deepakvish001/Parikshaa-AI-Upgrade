const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');
const T={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',webp:'image/webp'};
// Sirf isi folder ki files, pehle se padhi hui: maanga gaya raasta disk tak nahi jaata. Sirf isi machine par.
const FILES=new Map(fs.readdirSync(R,{recursive:true,withFileTypes:true}).filter(e=>e.isFile()).map(e=>{const f=path.join(e.parentPath,e.name);return['/'+path.relative(R,f).split(path.sep).join('/'),[T[f.split('.').pop()]||'text/plain',fs.readFileSync(f)]]}));FILES.set('/',FILES.get('/index.html'));
const s=http.createServer((q,r)=>{const f=FILES.get(q.url.split('?')[0]);if(!f){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f[0]});r.end(f[1])}).listen(0,'127.0.0.1');
let n=0,bad=0;const ok=(w,c)=>{n++;if(!c){bad++;console.log('NAHI:',w)}};
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),U='http://127.0.0.1:'+s.address().port+'/';const p=await b.newPage({viewport:{width:1440,height:900}});p.on('pageerror',e=>ok('error '+e.message,false));
await p.goto(U);await p.waitForTimeout(1500);ok('shape on',await p.locator('.cps [aria-pressed=true]').count()===1);
await p.click('[data-shape=cup]');await p.waitForTimeout(300);ok('cup',await p.locator('[data-shape=cup][aria-pressed=true]').count()===1);
await p.click('.hb [data-pause]');ok('pause',await p.locator('.hb [data-pause].stopped').count()===1);
for(const t of ['lld','hld','sql','web','ml','fde']){await p.click('#tb-'+t);ok(t,await p.locator('#tk-'+t).isVisible()&&await p.locator('.tkp:visible').count()===1)}
await p.focus('#tb-fde');await p.keyboard.press('ArrowDown');ok('keys',await p.locator('#tb-dsa[aria-selected=true]').count()===1);
await p.click('#tk-dsa .tkb li:nth-child(8) button');ok('stage',(await p.textContent('#tk-dsa .tks')).includes('Dynamic programming'));
await p.click('[data-move=exam]');const d=await p.textContent('#lastday');ok('move '+d,d!=='Last day: day 16');
await p.click('[data-bug="3"]');ok('galat',(await p.textContent('#bugsay')).startsWith('That line is fine'));await p.click('[data-bug="1"]');const y=await p.textContent('#bugsay');ok(y,y.includes('answers 0')&&y.includes('was -4'));
await p.click('[data-run]');ok('lab',await p.locator('#lab-out').isVisible()&&!await p.locator('#lab-in').isVisible());
await p.locator('.bt').scrollIntoViewIfNeeded();await p.waitForTimeout(3500);ok('battle',Number(await p.textContent('#bt-a'))>0);
await p.click('header .btn.main');await p.waitForTimeout(300);ok('signup',await p.locator('h1',{hasText:'line one'}).isVisible());
await p.click('.go1');ok('khaali',await p.locator('.er:visible').count()===4);
await p.fill('#name','Asha');await p.fill('#email','asha@college.edu');await p.fill('#password','short');ok('bars',(await p.textContent('#st-t')).includes('7 more'));await p.fill('#password','chai at four today');await p.check('#adult');await p.click('.go1');await p.waitForTimeout(300);ok('verify',(await p.textContent('#to-mail'))==='asha@college.edu');
await p.goto(U+'#login');await p.waitForTimeout(300);await p.fill('#email','a@b.co');await p.fill('#password','x');await p.click('[data-eye]');ok('eye',await p.getAttribute('#password','type')==='text');await p.click('.go1');ok('wrong',await p.locator('.al').isVisible());await p.click('.fg');await p.waitForTimeout(200);await p.fill('#email','a@b.co');await p.click('.go1');ok('sent',await p.locator('#sent').isVisible());
await p.click('[data-theme-button]');ok('light',await p.evaluate(()=>document.documentElement.dataset.theme)==='light');
console.log(n-bad+'/'+n);await b.close();s.close()})()
