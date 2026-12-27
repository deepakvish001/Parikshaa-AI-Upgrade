// Home v7 (owner, 27 Dec 2026): purana home waisa hi, sirf hero (neela, nayi line) aur footer naye. home.js ke baad, app.js se pehle.
{
const LINES = [['Code your way in.', 'Someone gets in every year.<br>This year, you.'], ['Clear the round. Take the seat.', 'Your seat<br>is still open.'], ['First line to final round.', 'The final round<br>starts at line one.']];
const go = k => window.parent !== window ? window.parent.postMessage({ go: k }, '*') : location.assign('../mock-v7/index.html#' + k), n = (() => { try { return Math.min(2, Math.max(0, +localStorage.pk7line || 0)) } catch { return 0 } })(), old = window.mixHome;
window.TAG = [LINES[n][0], 'FAANG interviews, campus placements, ICPC.'];
const swap = (s, a, b) => { if (!s.includes(a)) throw Error('home-v7: nahi mila: ' + a.slice(0, 50)); return s.replace(a, b) };
window.mixHome = x => {
  let h = old(x);
  h = swap(h, 'First from the judge, then from FAANG. Learn DSA in order, sit timed coding rounds in FAANG and MAANG style, and take your team to ICPC.', 'FAANG interviews, campus placements, ICPC. Learn DSA in order, solve every day, and sit timed rounds before the real one.');
  h = swap(h, 'Hello, World.<br>Hello, MAANG.<br>Hello, World Finals.', LINES[n][1]);
  h = swap(h, 'Write your first program here. Go on to DSA, FAANG and MAANG coding interviews, and ICPC. Every line you submit is run by a judge, test by test, until it says Accepted.', 'Start with one problem today. We keep the order, the revision and the clock; you write the code.');
  return h;
};
// home ke bahar ka har raasta v7 ke page par jaata hai
const TO = { 'my-prep': 'prep', 'study-plans': 'study-plans', cpp: 'c-cpp', java: 'c-java', python: 'c-python', javascript: 'c-javascript', 'dsa-cpp': 'c-dsa-cpp', cp: 'c-cp', 'plan-interview-75': 'prep', leaderboard: 'achievements', settings: 'my-settings', daily: 'problems', c: 'courses', sql: 'cs-dbms' }, SAME = 'problems contests profile interview projects revision roadmap articles achievements editor help today'.split(' ');
const PRE = [['p-', 'solve'], ['mock-', 'interview'], ['ch-', 'c-dsa-cpp'], ['lesson-', 'lesson'], ['read-', 'articles'], ['plan-', 'study-plans'], ['project-', 'projects']], to = k => TO[k] ?? (SAME.includes(k) ? k : PRE.find(q => k.startsWith(q[0]))?.[1] ?? 'help');
document.addEventListener('click', ev => { const a = ev.target.closest('a[href^="#"]'), b = ev.target.closest('[data-a=say],[data-a=topic]'); let k = a && a.getAttribute('href').slice(1); if (b) k = b.dataset.a === 'say' ? 'NEW' : 'problems'; if (!k || k === 'home') return; ev.preventDefault(); ev.stopPropagation(); go(k === 'NEW' ? 'new-prep' : to(k)) }, true);
document.addEventListener('submit', ev => { if (ev.target.id === 'hq') { ev.preventDefault(); ev.stopPropagation(); go('new-prep') } }, true);
addEventListener('DOMContentLoaded', () => { const d = document.createElement('div'); d.className = 'v7l'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Preview: pick a line'); d.innerHTML = '<span>Hero line</span>' + LINES.map((l, i) => `<button data-l="${i}" aria-pressed="${i === n}" title="${l[0]}">${i + 1}</button>`).join('') + '<button class="w">See the inside pages</button>'; d.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.className === 'w') return go('today'); try { localStorage.pk7line = b.dataset.l } catch {} location.reload() }); document.body.append(d) });
if (!location.hash) location.replace('#home');
}
