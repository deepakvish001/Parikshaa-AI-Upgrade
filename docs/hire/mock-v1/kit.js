// Chhote auzaar: likhai, icon, dabba, table, yaad (localStorage).
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const I = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[n] ?? ''}</svg>`;
const rnd = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return ((h ^ h >>> 15) >>> 0) / 2 ** 32 };
const pick = (a, s) => a[Math.floor(rnd(s) * a.length)], fmt = n => n.toLocaleString('en-IN'), pl = (n, w) => `${fmt(n)} ${w}${n === 1 ? '' : 's'}`;
const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), WD = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ');
const now = new Date(), day = n => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n), dt = n => { const d = day(n); return `${d.getDate()} ${MON[d.getMonth()]}` }, wd = n => { const d = day(n); return `${WD[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}` }, ago = n => n === 0 ? 'Today' : n === 1 ? 'Yesterday' : `${n} days ago`;
// Jo yaad rehta hai. apps: Dev ki applications { round, haalat }
const KEY = 'ph1', FRESH = () => ({ theme: 'dark', apps: { be: { k: 2, st: 'todo', d: 6 }, qa: { k: 1, st: 'wait', d: 2 }, data: { k: 2, st: 'no', d: 19 } }, mv: {}, f: {}, msgs: {}, tog: {}, notes: {}, jobs: [], cos: [], verdict: {} });
const S = { ...FRESH(), ...(() => { try { return JSON.parse(localStorage[KEY]) } catch { return {} } })() }, save = () => { try { localStorage[KEY] = JSON.stringify(S) } catch {} };
const reset = () => { for (const k of Object.keys(S)) delete S[k]; Object.assign(S, FRESH()); save() };
const T = {}; // sirf is khidki me: khule tab, chune hue
const say = t => { $('#say').textContent = t }, toast = t => { $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); document.body.append(d); d.textContent = t; setTimeout(() => d.remove(), 2800) };
const ask = h => { $('#dlg').innerHTML = h; if (!$('#dlg').open) $('#dlg').showModal() }, shut = () => $('#dlg').open && $('#dlg').close();
const btn = (t, a, v = '', c = '', i = '') => `<button class="btn ${c}" data-a="${a}" data-v="${e(v)}" data-f="${a}-${e(v)}">${i ? I(i) : ''}${t}</button>`, go = (t, h, c = '', i = '') => `<a class="btn ${c}" href="#${h}">${i ? I(i) : ''}${t}</a>`;
const tag = (t, c = '', i = '') => `<span class="tag ${c}">${i ? I(i) : ''}${t}</span>`, tl = (i, t = 0, c = '') => `<span class="tl t${t} ${c}">${I(i)}</span>`;
const head = (t, sub = '', right = '') => `<div class="hd"><div class="grow"><h1>${t}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${right ? `<div class="row wrap">${right}</div>` : ''}</div>`;
const box = (t, body, right = '', sub = '', c = '') => `<section class="box ${c}"><div class="bh"><div class="grow"><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>${body}</section>`;
const bar = (n, c = '', of = 100) => `<span class="bar ${c}" role="img" aria-label="${n} of ${of}"><i style="width:${100 * n / of}%"></i></span>`;
const nums = a => `<div class="box nums">${a.map(([n, t, x]) => `<div><b class="num">${n}</b><span>${t}</span>${x ? `<em>${x}</em>` : ''}</div>`).join('')}</div>`;
const table = (h, rows, c = '') => `<div class="tw" tabindex="0" role="group" aria-label="Table"><table class="t ${c}"><thead><tr>${h.map(x => Array.isArray(x) ? `<th class="${x[1]}">${x[0]}</th>` : `<th>${x || '<span class="vh">More</span>'}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const seg = (k, opts, cur, lab) => `<div class="seg" role="group" aria-label="${lab}">${opts.map(([v, t, i]) => `<button data-a="set" data-k="${k}" data-v="${v}" data-f="${k}-${v}" aria-pressed="${cur === v}">${i ? I(i) : ''}${t}</button>`).join('')}</div>`;
const sw = (k, t, sub = '', on = false) => { const v = S.tog[k] ?? on; return `<div class="swr"><div class="grow"><b id="sw-${k}">${t}</b>${sub ? `<p>${sub}</p>` : ''}</div><button class="swt" role="switch" aria-checked="${v}" aria-labelledby="sw-${k}" data-a="tog" data-v="${k}" data-d="${on ? 1 : ''}" data-f="sw-${k}"><i></i></button></div>` };
const fld = (k, lab, def = '', x = '') => `<label class="fl1"><span>${lab}</span><input id="f-${k}" data-i="${k}" value="${e(S.f[k] ?? def)}" ${x}></label>`, area = (k, lab, def = '', rows = 5) => `<label class="fl1"><span>${lab}</span><textarea id="f-${k}" data-i="${k}" rows="${rows}">${e(S.f[k] ?? def)}</textarea></label>`, sel = (k, lab, opts, def) => `<label class="fl1"><span>${lab}</span><span class="sel"><select id="f-${k}" data-i="${k}" data-r="1">${opts.map(o => `<option ${o === (S.f[k] ?? def ?? opts[0]) ? 'selected' : ''}>${e(o)}</option>`).join('')}</select>${I('chevron-down')}</span></label>`;
const find = (k, ph) => `<label class="fld">${I('search')}<span class="vh">${ph}</span><input id="f-${k}" data-i="${k}" data-r="1" placeholder="${ph}" value="${e(S.f[k] ?? '')}" autocomplete="off"></label>`;
const KW = /^(const|let|var|function|return|if|else|for|while|of|in|new|class|import|from|export|async|await|def|null|true|false)$/;
const hl = s => s.split(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\/[^\n]*|\b\d+\b|\b\w+\b)/).map(t => !t ? '' : t.startsWith('//') ? `<span class="k4">${e(t)}</span>` : /^["']/.test(t) ? `<span class="k5">${e(t)}</span>` : /^\d/.test(t) ? `<span class="k3">${t}</span>` : KW.test(t) ? `<span class="k1">${t}</span>` : e(t)).join('');
const code = (s, x = {}) => `<div class="cd1" tabindex="0" role="group" aria-label="${x.lab ?? 'Code'}">${s.split('\n').map((l, i) => `<div class="${x.on?.includes(i + 1) ? 'on' : ''}"><span aria-hidden="true">${i + 1}</span><code>${hl(l) || ' '}</code></div>`).join('')}</div>`;
window.K = { $, $$, e, I, rnd, pick, fmt, pl, day, dt, wd, ago, S, T, save, reset, say, toast, ask, shut, btn, go, tag, tl, head, box, bar, nums, table, seg, sw, fld, area, sel, find, hl, code };
window.A = {}; window.PG = {}; window.PRE = {};
}
