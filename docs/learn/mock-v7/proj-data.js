// Projects ka saamaan: 30 project ki list, aur "Seat Hold" poora: README, files, Sahayak ke badlaav, hints, sawaal, aur checks jo sach me chalte hain.
{
const readme = `A cinema sells seats online. When you press a seat it is yours for 5 minutes. Pay in that time and it is sold to you. Do not, and it goes back to everyone.

The server is written. It calls \`seats.js\` for every request. **You change \`seats.js\` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| \`GET /seats\` | \`200\`, the seats nobody holds and nobody bought | |
| \`POST /holds\` with a seat and a user | \`201\`, the hold: \`id\`, \`seat\`, \`user\`, \`until\` | \`404\` no such seat, \`409\` somebody has it |
| \`POST /holds/:id/pay\` | \`200\`, the seat and \`"sold"\` | \`404\` no such hold, \`410\` the hold is over |

## Rules

1. A hold lasts \`holdMs\`, which is 5 minutes. At that moment it is over.
2. One seat, one person. Also when two people press it in the same moment.
3. Paying twice is not an error. The second answer is the same as the first, even an hour later.
4. A sold seat stays sold after the server restarts. A hold does not have to.

## What you are given

| | |
|---|---|
| \`this.now()\` | The time in milliseconds. Do not use \`Date.now()\`: the checks move the clock |
| \`await this.store.log(text)\` | Writes one line down. Every try is written before it is answered |
| \`await this.store.read()\` | The list you wrote last, or \`[]\` |
| \`await this.store.write(list)\` | Keeps a list. It is there after a restart |

## Points

| Part | Points |
|---|---|
| The basics | 30 |
| One seat, one person | 30 |
| The hold ends | 25 |
| Paid means sold | 15 |

A part gives its points when all its checks pass. Run does the checks you can see. Submit does the hidden ones too.`;

const start = `// This is the file you change. server.js calls it.

export class Seats {
  constructor({ seats, holdMs, now, store }) {
    this.seats = seats; // ["A1", "A2", ...]
    this.holdMs = holdMs;
    this.now = now;
    this.store = store;
    this.holds = new Map(); // id -> hold
  }

  // Called once, when the server starts.
  async open() {}

  // GET /seats
  free() {
    return this.seats;
  }

  // POST /holds
  async hold(seat, user) {
    if (!this.seats.includes(seat)) return { error: "no_such_seat" };
    // Every try is written down first.
    await this.store.log(\`\${user} wants \${seat}\`);
    const id = String(this.holds.size + 1);
    const hold = { id, seat, user, until: this.now() + this.holdMs };
    this.holds.set(id, hold);
    return hold;
  }

  // POST /holds/:id/pay
  async pay(id) {
    return { error: "not_written_yet" };
  }
}
`;

const server = `import { createServer } from "node:http";
import { Seats } from "./seats.js";
import { store } from "./store.js";

const STATUS = { no_such_seat: 404, no_such_hold: 404, seat_taken: 409, hold_over: 410, not_written_yet: 501 };
const seats = new Seats({
  seats: ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"],
  holdMs: 5 * 60 * 1000,
  now: () => Date.now(),
  store,
});
await seats.open();

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const answer = (right, out) => send(out.error ? STATUS[out.error] ?? 500 : right, out);

  if (req.method === "GET" && req.url === "/seats") return send(200, { free: seats.free() });
  if (req.method === "POST" && req.url === "/holds") {
    const { seat, user } = await bodyOf(req);
    return answer(201, await seats.hold(seat, user));
  }
  const pay = /^\\/holds\\/(\\w+)\\/pay$/.exec(req.url);
  if (req.method === "POST" && pay) return answer(200, await seats.pay(pay[1]));
  send(404, { error: "no_such_page" });
}).listen(process.env.PORT);
`;

const store = `import { appendFile, readFile, writeFile } from "node:fs/promises";

export const store = {
  log: (text) => appendFile("tries.log", text + "\\n"),
  read: async () => {
    try {
      return JSON.parse(await readFile("sold.json", "utf8"));
    } catch {
      return [];
    }
  },
  write: (list) => writeFile("sold.json", JSON.stringify(list)),
};
`;

// Sahayak ke chaar badlaav, kram me. Pehla lagbhag sahi: jaanch likhne se pehle hoti hai, isliye ek saath aaye do log dono seat le jaate hain.
const TAKEN = '    if (this.taken(seat)) return { error: "seat_taken" };\n', LOG = '    // Every try is written down first.\n    await this.store.log(`${user} wants ${seat}`);\n';
const PAY3 = `    const hold = this.holds.get(id);
    if (!hold) return { error: "no_such_hold" };
    if (hold.until <= this.now()) return { error: "hold_over" };
    return { seat: hold.seat, state: "sold" };
`;
const steps = [
  { k: 'one', good: 0, say: 'A hold must first look whether the seat is taken. I add a small `taken` check and use it in `hold` and in `free`.', has: 'taken(seat) {', edit: [[LOG, TAKEN + LOG], ['    return this.seats;\n', '    return this.seats.filter((seat) => !this.taken(seat));\n'], ['  // GET /seats\n', '  taken(seat) {\n    return [...this.holds.values()].some((h) => h.seat === seat);\n  }\n\n  // GET /seats\n']] },
  { k: 'one', good: 1, need: 'one', say: 'You are right to doubt it. `store.log` waits, and in that wait a second request passes the same check. I look **after** the wait, so nothing can come between the look and the hold.', has: LOG + TAKEN, edit: [[TAKEN + LOG, LOG + TAKEN]] },
  { k: 'time', good: 0, need: 'one', say: 'Two things. A hold counts only while `until` is ahead of the clock. And `pay` finds the hold, refuses it when it is over, and says sold.', has: 'h.until > this.now()', edit: [['some((h) => h.seat === seat)', 'some((h) => h.seat === seat && h.until > this.now())'], ['    return { error: "not_written_yet" };\n', PAY3]] },
  { k: 'sold', good: 1, need: 'time', say: 'Now `pay` only says sold, it remembers nothing. I keep a set of sold seats, write it to the store, and read it back in `open`. A hold that is paid answers the same for ever.', has: 'this.sold', edit: [['    this.holds = new Map(); // id -> hold\n', '    this.holds = new Map(); // id -> hold\n    this.sold = new Set();\n'], ['  async open() {}\n', '  async open() {\n    this.sold = new Set(await this.store.read());\n  }\n'], ['    return [...this.holds.values()].some(', '    if (this.sold.has(seat)) return true;\n    return [...this.holds.values()].some('], [PAY3, `    const hold = this.holds.get(id);
    if (!hold) return { error: "no_such_hold" };
    const answer = { seat: hold.seat, state: "sold" };
    if (hold.paid) return answer;
    if (hold.until <= this.now()) return { error: "hold_over" };
    hold.paid = true;
    this.sold.add(hold.seat);
    await this.store.write([...this.sold]);
    return answer;
`]] },
];

// Worker me chalta hai, isliye bahar ka kuch nahi leta. mode: 'show' dikhne wale checks, 'all' sab, 'try' learner ki apni requests.
const run = async (src, mode, chain) => {
  const lines = [], out = (...a) => { if (lines.length < 200) lines.push(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')) };
  let Seats; try { Seats = new Function('console', '"use strict";' + src.replace(/^export (default )?/gm, '') + '\n;return Seats;')({ log: out, error: out, warn: out, info: out }) } catch (x) { return { bad: `seats.js: ${x.message}`, lines } }
  const ST = { no_such_seat: 404, no_such_hold: 404, seat_taken: 409, hold_over: 410, not_written_yet: 501 }, MIN = 6e4;
  const app = async () => { let now = 36e6, kept = [], s; const seen = [], store = { log: async t => { out(t); for (let i = 0; i < 5; i++) await null }, read: async () => [...kept], write: async v => { kept = [...v] } };
    const boot = async () => { s = new Seats({ seats: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'], holdMs: 5 * MIN, now: () => now, store }); await s.open?.() };
    const req = async (m, u, b) => { let r; try { if (u === '/seats') r = [200, { free: s.free() }]; else { const p = /^\/holds\/(\w+)\/pay$/.exec(u), o = p ? await s.pay(p[1]) : await s.hold(b.seat, b.user); r = [o?.error ? ST[o.error] ?? 500 : p ? 200 : 201, o ?? null] } } catch (x) { out(`Error: ${x.message}`); r = [500, { error: x.message }] } seen.push({ q: `${m} ${u}`, b: b ?? null, s: r[0], a: JSON.parse(JSON.stringify(r[1])) }); return { status: r[0], body: r[1] } };
    await boot(); return { seen, free: async () => (await req('GET', '/seats')).body.free ?? [], hold: (seat, user) => req('POST', '/holds', { seat, user }), pay: id => req('POST', `/holds/${id}/pay`), wait: m => { now += m * MIN; seen.push({ w: `${m} minutes pass` }) }, again: async () => { await boot(); seen.push({ w: 'The server restarts' }) } } };
  const want = (r, n) => r.status === n ? '' : `Expected ${n}, got ${r.status}`;
  const T = [
    ['basics', 0, 'All 8 seats are free at the start', async a => { const f = await a.free(); return f.length === 8 ? '' : `Expected 8 seats, got ${f.length}` }],
    ['basics', 0, 'A hold answers 201 with its id and seat', async a => { const r = await a.hold('A1', 'riya'); return want(r, 201) || (r.body.id && r.body.seat === 'A1' ? '' : 'The answer has no id or another seat') }],
    ['basics', 0, 'A held seat is not in the free list', async a => { await a.hold('A1', 'riya'); return (await a.free()).includes('A1') ? 'A1 is still in the list' : '' }],
    ['basics', 1, 'A seat that does not exist answers 404', async a => want(await a.hold('Z9', 'riya'), 404)],
    ['one', 0, 'The second person gets 409', async a => { await a.hold('A1', 'riya'); return want(await a.hold('A1', 'aman'), 409) }],
    ['one', 1, 'Two people press one seat in the same moment', async a => { const r = await Promise.all(['riya', 'aman'].map(u => a.hold('A2', u))), n = r.filter(x => x.status === 201).length; return n === 1 ? '' : `${n} people got the seat` }],
    ['one', 1, 'Twenty people, three seats, one moment', async a => { const r = await Promise.all([...Array(20)].map((_, i) => a.hold(`A${1 + i % 3}`, `u${i}`))), n = r.filter(x => x.status === 201).length; return n === 3 ? '' : `Expected 3 holds, got ${n}` }],
    ['ends', 0, 'After 5 minutes the seat is free again', async a => { await a.hold('A1', 'riya'); if ((await a.free()).includes('A1')) return 'It was never held'; a.wait(5); return (await a.free()).includes('A1') ? '' : 'A1 is still held' }],
    ['ends', 1, 'Paying too late answers 410', async a => { const r = await a.hold('A1', 'riya'); a.wait(6); return want(await a.pay(r.body.id), 410) }],
    ['ends', 1, 'A late payer does not take the seat from the next person', async a => { const r = await a.hold('A1', 'riya'); a.wait(6); const n = await a.hold('A1', 'aman'); return want(n, 201) || want(await a.pay(r.body.id), 410) || want(await a.pay(n.body.id), 200) }],
    ['pay', 0, 'Paying in time answers 200 and "sold"', async a => { const r = await a.hold('A1', 'riya'), p = await a.pay(r.body.id); return want(p, 200) || (p.body.state === 'sold' ? '' : 'The state is not "sold"') }],
    ['pay', 1, 'Paying twice gives the same answer, an hour later too', async a => { const r = await a.hold('A1', 'riya'), p = await a.pay(r.body.id); a.wait(60); const q = await a.pay(r.body.id); return want(p, 200) || want(q, 200) || (JSON.stringify(p.body) === JSON.stringify(q.body) ? '' : 'The two answers are not the same') }],
    ['pay', 1, 'A sold seat stays sold after a restart', async a => { const r = await a.hold('A1', 'riya'); const p = await a.pay(r.body.id); await a.again(); a.wait(10); return want(p, 200) || ((await a.free()).includes('A1') ? 'A1 is for sale again' : '') }],
  ];
  if (mode === 'try') { let a; try { a = await app(); let last = null; for (const c of chain) { if (c === 'free') await a.free(); else if (c === 'wait') a.wait(6); else if (c === 'again') await a.again(); else if (c === 'pay') await a.pay(last ?? '1'); else { const r = await a.hold('A1', c); if (r.status === 201) last = r.body.id } } } catch (x) { return { bad: x.message, lines } } return { seen: a.seen, lines } }
  const res = []; for (const [g, h, t, f] of T) { if (h && mode === 'show') continue; out(`-- ${h ? 'hidden check' : t}`); let a, why; try { a = await app(); why = await f(a) } catch (x) { why = x.message } res.push({ g, h, t, ok: !why, why, seen: h ? null : a?.seen ?? [] }) }
  return { res, lines };
};

window.PROJ = {
  id: 'seat-hold', run, steps,
  files: { 'README.md': readme, 'seats.js': start, 'server.js': server, 'store.js': store },
  groups: [['basics', 'The basics', 30], ['one', 'One seat, one person', 30], ['ends', 'The hold ends', 25], ['pay', 'Paid means sold', 15]],
  brief: ['A cinema sells seats online. You press a seat, it is yours for 5 minutes, and then you pay or lose it. On a Friday evening two people press the last seat in the same second.', 'The server is there and it answers. The part that decides who gets a seat is almost empty. Write it: hold a seat, let the hold end, sell it once, and remember what was sold when the server restarts.', ['Two requests that arrive **in the same moment**', 'Things that **end by themselves**, with a clock you do not own', 'An answer that is **the same the second time**', 'What must be **written down** and what may be lost', 'Reading a spec, and changing one file of four']],
  hints: [['one', 'Two people, one seat', ['Which line decides that a seat is free? Which line makes the hold? What can happen between them?', '`await` is a door: other requests walk through while you wait. Do the look and the hold with no `await` between them.']], ['time', 'The hold ends', ['You need no timer. Every hold already carries `until`.', 'A seat is taken when some hold of it has `until` ahead of `this.now()`. Use the same idea in `free`, `hold` and `pay`.']], ['sold', 'Paid means sold', ['After an hour the hold is over but the seat is sold. So sold is not a kind of hold.', 'Keep sold seats in a list of their own. Write it when it changes, read it in `open`.']]],
  pills: { one: ['Two people, one seat', 'In seats.js, two people can hold A1. The second must get 409.'], time: ['The hold ends', 'In seats.js, a hold must be over after 5 minutes, and paying late must answer 410.'], sold: ['Paid means sold', 'In seats.js, a paid seat must stay sold after a restart, and paying twice must give the same answer.'] },
  ask: [['Two people press A1 in the same millisecond. Walk through your code and say why only one gets it.', 'The look and the hold happen with no `await` between them. Node runs one piece of code at a time, so the second request looks only after the first has put its hold in the map. With two servers this is no longer true: then the database has to decide, with a unique row for the seat.'], ['Why is there no timer that removes old holds?', 'A timer can be late, and it is lost when the server restarts. Comparing `until` with the clock on every look is always right. Old holds only cost memory, which a slow clean-up can take care of.'], ['The cinema grows to 400 halls and 10 servers. What breaks first?', 'The map lives in one server, so two servers would each sell A1. The holds must move to one shared place, a database row or Redis, that lets only one of two writes win.']],
  board: { alone: [['Meera', 100, 31, 'Node'], ['Arjun', 100, 38, 'Python'], ['Farhan', 100, 44, 'Node'], ['Sneha', 85, 40, 'Node'], ['Kabir', 85, 45, 'Python'], ['Tanvi', 60, 45, 'Node']], ai: [['Ishaan', 100, 17, 'Node'], ['Pooja', 100, 22, 'Python'], ['Rahul', 100, 29, 'Node'], ['Divya', 85, 26, 'Node'], ['Nikhil', 60, 33, 'Node']] },
};

// [slug, naam, kism, level, minute, icon, rang, ek line, topics, kya jaanchta hai]
window.PROJECTS = [
  ['seat-hold', 'Seat Hold', 'build', 1, 45, 'ticket', 5, 'Hold a cinema seat for 5 minutes, take the money, never sell it twice.', ['Concurrency', 'API design', 'State'], []],
  ['tatkal-rush', 'Tatkal Rush Limiter', 'build', 0, 45, 'gauge', 0, 'A booking site at 10 am. Give every user a fair number of requests.', ['API design', 'Concurrency', 'Algorithms'], ['A sliding window and a token bucket', 'Telling a user how long to wait', 'Many requests in the same moment']],
  ['payment-webhooks', 'Payment Webhooks', 'build', 1, 60, 'coins', 3, 'A bank tells you about a payment, sometimes twice. Count it once.', ['Database', 'Idempotency', 'Security'], ['The same message a second time', 'Messages in the wrong order', 'A signature nobody can fake']],
  ['short-links', 'Short Links with Expiry', 'build', 0, 45, 'link-2', 2, 'Turn a long address into six letters that stop working on time.', ['API design', 'Database', 'Hashing'], ['Two links that want the same letters', 'Links that end', 'Counting visits']],
  ['lru-service', 'LRU Cache Service', 'build', 0, 45, 'layers', 1, 'Keep the last things used, forget the rest, answer in one step.', ['Data structures', 'API design'], ['A map and a linked list together', 'What to forget first', 'Hit and miss counts']],
  ['parcel-states', 'Parcel Tracking States', 'build', 0, 45, 'route', 8, 'A parcel is packed, sent, delivered or returned. Allow only real steps.', ['State', 'Validation'], ['Steps that are not allowed', 'A history that is never changed', 'Scans that come late']],
  ['coupon-engine', 'Coupon Engine', 'build', 1, 60, 'ticket', 4, 'Percent, flat, first order, not with others. Find the right price.', ['Rules', 'Money', 'Testing'], ['Rules that work together', 'Money without lost paise', 'A price you can explain']],
  ['job-queue', 'Job Queue with Retry', 'build', 1, 60, 'list-checks', 6, 'Take jobs, run them, try again when they fail, and give up in time.', ['Concurrency', 'Scheduling', 'Database'], ['One worker for one job', 'Waiting longer after each failure', 'Jobs that were running when the server died']],
  ['file-dedupe', 'File Dedupe Store', 'build', 1, 60, 'copy', 2, 'A thousand people save the same photo. Keep it once.', ['Hashing', 'Files'], ['Telling equal files apart from close ones', 'Deleting what nobody uses', 'Half-written files']],
  ['notification-digest', 'Notification Digest', 'build', 1, 45, 'mail', 7, 'Forty likes should be one message, not forty.', ['Scheduling', 'Data modelling'], ['Grouping by time and person', 'Quiet hours in another time zone', 'Never the same thing twice']],
  ['mini-sql', 'Mini SQL Engine', 'build', 2, 75, 'database', 6, 'Read a SELECT and run it on tables of your own.', ['Parsing', 'Data structures'], ['Turning text into a plan', 'JOIN without checking every pair', 'Errors that point to the word']],
  ['bank-ledger', 'Scheduled Bank Ledger', 'build', 2, 75, 'briefcase', 0, 'Payments for tomorrow, balances for today, and not a paisa lost.', ['Transactions', 'Scheduling', 'Money'], ['Both sides of a transfer or none', 'Payments that fall due while the server is off', 'A balance on any past day']],
  ['canteen-wallet', 'Canteen Wallet, One Rupee Off', 'fix', 0, 45, 'bug', 4, 'The wallet and the till never agree at night. Find four bugs.', ['Debugging', 'Money'], ['Money kept as a decimal', 'A refund that is too kind', 'Fixing without breaking the rest']],
  ['who-can-see', 'Who Can See My Marks', 'fix', 1, 60, 'lock', 7, 'Change a number in the address and you see somebody else\'s result.', ['Security', 'API design'], ['Who asks, and whose row it is', 'Lists that say too much', 'The right refusal']],
  ['never-logs-out', 'Login That Never Logs Out', 'fix', 0, 45, 'person', 1, 'You press Log out. The old link still works a week later.', ['Security', 'State'], ['Where a session really lives', 'Sessions that end', 'Logging out everywhere']],
  ['skipping-search', 'Search That Skips Results', 'fix', 0, 45, 'search', 2, 'Page two starts too late, and one hostel is never shown.', ['Debugging', 'Database'], ['Pages that lose a row', 'An order that is never equal', 'Capital letters and accents']],
  ['stock-below-zero', 'Stock Below Zero', 'fix', 1, 60, 'box', 3, 'Ten in stock, twelve sold. It happens only in a sale.', ['Concurrency', 'Database'], ['Looking and changing in one step', 'A cancelled order gives back once', 'Proving a bug you cannot see']],
  ['slow-report', 'The Slow Report', 'fix', 1, 60, 'timer', 4, 'It took 1 second in June. Now the head waits a minute.', ['Performance', 'Database'], ['One query in place of a thousand', 'The index that is missing', 'The same numbers, faster']],
  ['duplicate-orders', 'Duplicate Orders After a Retry', 'fix', 1, 45, 'repeat', 5, 'The network blinks, the app tries again, two dosas arrive.', ['Idempotency', 'API design'], ['A key for each try', 'The same key with another order', 'Two tries at once']],
  ['growing-memory', 'Memory That Keeps Growing', 'fix', 2, 60, 'sprout', 8, 'The server dies every night at 3. By day it looks fine.', ['Performance', 'Debugging'], ['Lists that only grow', 'Listeners nobody removes', 'Measuring before changing']],
  ['open-webhook', 'Webhook Signature Accepts Anything', 'fix', 2, 60, 'flag', 7, 'It checks a signature. Then it says yes to a wrong one.', ['Security', 'Debugging'], ['What exactly is signed', 'An old message sent again', 'Failing closed']],
  ['hostel-mess', 'Hostel Mess Booking', 'design', 1, 60, 'coffee', 3, 'Book meals, cancel till 6 pm, and tell the cook a number.', ['Data modelling', 'API design'], ['Choosing your own tables', 'A rule that depends on the clock', 'Counts that stay right']],
  ['comments-replies', 'Comments with Replies', 'design', 1, 60, 'messages-square', 0, 'Replies to replies, newest first, and a page that opens fast.', ['Data modelling', 'Database'], ['A tree in a table', 'Pages of a tree', 'Deleting a comment with replies']],
  ['split-bill', 'Split the Bill', 'design', 1, 60, 'arrow-left-right', 8, 'Five friends, one trip, and the fewest payments to settle it.', ['Algorithms', 'Money', 'Data modelling'], ['Equal, by share, and by item', 'The last paisa', 'Fewer payments']],
  ['exam-seating', 'Exam Seating Service', 'design', 2, 75, 'layout-grid', 1, '1,200 students, 30 rooms, and nobody next to the same paper.', ['Algorithms', 'Data modelling'], ['Rules that fight each other', 'Changing a plan at 9 am', 'Saying why it is impossible']],
  ['desk-agent', 'Desk Agent with Tools', 'ai', 1, 60, 'sparkles', 1, 'A model asks for a tool. Run it safely, answer, and know when to stop.', ['LLM agents', 'Tool calling'], ['Arguments that make no sense', 'Two tools at once', 'A loop that ends']],
  ['notes-answers', 'Answers from Notes with Sources', 'ai', 1, 60, 'book-open', 2, 'Answer from the college notes, and show the page it came from.', ['Search', 'LLM apps'], ['Cutting notes into pieces', 'Finding the right piece', 'Saying "not in the notes"']],
  ['token-budget', 'Token Budget Gateway', 'ai', 1, 60, 'coins', 3, 'Many apps, one model, one bill. Nobody may spend it all.', ['LLM apps', 'Concurrency'], ['Counting before and after', 'Money held for an answer still coming', 'A fair refusal']],
  ['eval-runner', 'Eval Runner for Prompts', 'ai', 1, 60, 'list-checks', 8, 'You changed one word in the prompt. Is it better or worse?', ['LLM apps', 'Testing'], ['Cases with known answers', 'Results that can be compared', 'Failures you can open']],
  ['asks-first', 'Agent That Asks First', 'ai', 2, 75, 'circle-help', 5, 'It may read freely. Before it changes a thing, a person says yes.', ['LLM agents', 'Safety'], ['Which steps need a yes', 'Waiting without losing the work', 'Undoing a step']],
];
}
