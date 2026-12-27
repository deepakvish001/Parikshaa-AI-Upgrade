// My Prep: chat ki baat samajhna, plan banana, board ka data. DOM yahan nahi.
// Product me ye kaam server karta hai (POST /planner/ask, draft, plan); yahan sirf UI chalane ke liye chhota roop.
{
const DAY = 864e5, D0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const today = () => D0(new Date()), add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const from = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) };
const MON = 'January February March April May June July August September October November December'.split(' '), WD = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
const long = s => { const d = from(s); return `${WD[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}` }, short = s => { const d = from(s); return `${d.getDate()} ${MON[d.getMonth()].slice(0, 3)}` };
const hours = m => m < 60 ? `${m} minutes` : `${m / 60 === 1 ? '1 hour' : `${+(m / 60).toFixed(2)} hours`}`, hs = m => m < 60 ? `${m} min` : `${+(m / 60).toFixed(2)} hr`;
const daysWord = a => a.length === 7 ? 'every day' : a.join() === '1,2,3,4,5' ? 'on weekdays' : a.join() === '0,6' ? 'on weekends' : 'on ' + a.map(d => WD[d].slice(0, 3)).join(', ');
const LANG = { cpp: 'C++', java: 'Java', python: 'Python', javascript: 'JavaScript', c: 'C' }, MASK = { c: 1, cpp: 2, java: 4, python: 8, javascript: 16 };
// topic -> main course ke chapters
const TOPICS = {
  start: ['First programs and input', 'hello-world-in-studio errors-are-friends exact-output-format variables-and-data-types reading-input arithmetic-operators'],
  decide: ['Decisions', 'if-else-basics logical-operators else-if-and-switch'], loops: ['Loops and patterns', 'while-loop for-loop digit-problems nested-loops pattern-printing'],
  fns: ['Functions', 'functions-basics math-with-functions scope-and-parameter-passing'], arr0: ['Arrays from the start', 'arrays-intro array-traversal-patterns array-modification frequency-arrays two-d-arrays'],
  str0: ['Strings from the start', 'characters-and-ascii strings-basics string-patterns'], rec0: ['First recursion', 'recursion-intro recursion-arrays-strings'],
  lib: ['Complexity and the library', 'time-complexity-big-o constraints-to-algorithm sorting-with-comparators hash-sets-and-maps ordered-sets-and-maps'],
  arr: ['Arrays and prefix sums', 'prefix-sums subarrays-and-kadane array-in-place-tricks matrix-patterns'], win: ['Two pointers and sliding window', 'two-pointers sliding-window-fixed sliding-window-variable'],
  hash: ['Hashing and strings', 'hashing-patterns prefix-sum-with-hashmap hash-set-tricks string-interview-patterns'], bs: ['Sorting and binary search', 'binary-search-basics binary-search-boundaries binary-search-on-answer counting-sort-and-sort-thinking'],
  greedy: ['Greedy and intervals', 'greedy-basics intervals greedy-with-sorting-and-heap'], bits: ['Bits and basic maths', 'bit-manipulation-basics bitmask-subsets-and-xor-tricks number-theory-basics'],
  rec: ['Recursion and backtracking', 'subsets-and-subsequences permutations-and-combinations backtracking-with-pruning'], list: ['Linked lists', 'linked-list-basics linked-list-fast-slow linked-list-reversal'],
  stack: ['Stacks and queues', 'stack-applications monotonic-stack monotonic-deque queue-deque-applications'], heap: ['Heaps', 'priority-queue-patterns heap-internals'],
  tree: ['Trees', 'tree-basics-traversals level-order-and-views tree-recursion-patterns tree-paths-and-lca'], bst: ['BST and tries', 'bst-basics trie-basics'],
  graph: ['Graphs', 'bfs-and-dfs grid-graphs topological-sort cycles-and-bipartite'], path: ['Shortest paths and union find', 'dijkstra disjoint-set-union minimum-spanning-tree bfs-shortest-paths-and-states'],
  dp1: ['Dynamic programming: first tables', 'dp-introduction dp-1d dp-grids'], dp2: ['Dynamic programming: classic families', 'dp-knapsack dp-subset-sum dp-lcs-family dp-lis dp-state-machines'], design: ['Design round', 'design-lru-cache design-iterators-and-streams design-ordered-and-composite-structures'],
  craft: ['Contest speed and observation', 'observations-and-invariants div2-abc-speed'], ncr: ['Counting and modular maths', 'modular-inverse-and-ncr combinatorics-basics sieve-and-factorization-advanced'], cons: ['Constructive and greedy proofs', 'constructive-algorithms-2 greedy-proofs-exchange-argument'],
  xor: ['Bitwise contest patterns', 'bitwise-problem-patterns binary-trie-xor'], sweep: ['Sweep line and search', 'sweep-line-and-coordinate-compression meet-in-the-middle games-basics'],
  rq: ['Range queries', 'fenwick-tree segment-tree-basics segment-tree-lazy-propagation sparse-table-and-rmq'], tree2: ['Trees for contests', 'lca-and-binary-lifting euler-tour-and-subtree-queries tree-dp-and-rerooting'], dp3: ['DP for contests', 'bitmask-dp digit-dp dp-with-data-structures'],
  str2: ['String algorithms', 'string-hashing kmp-and-z-function'], nt: ['Number theory for contests', 'extended-euclid-and-crt euler-phi-and-exponent-towers inclusion-exclusion-and-counting-2'], flow: ['Flows and matching', 'max-flow-and-min-cut bipartite-matching-hall-and-konig'], geo: ['Geometry', 'geometry-basics convex-hull-and-sweep-line'], icpc: ['ICPC sets', 'icpc-problem-archetypes icpc-mock-regionals team-roles-and-strategy'],
};
const DSA = 'arr win hash bs greedy bits rec list stack heap tree bst graph path dp1 dp2'.split(' ');
const GOALS = {
  product: { name: 'Product company interview', say: 'your product company interview', kind: 'Interview', icon: 'briefcase', hint: 'Arrays to DP, then the design round', topics: [...DSA, 'design'], mock: 1 },
  campus: { name: 'Campus placement', say: 'your campus placement', kind: 'Interview', icon: 'graduation-cap', hint: 'Loops to trees, for service and product rounds', topics: 'loops arr0 str0 lib arr win hash bs rec list stack tree dp1'.split(' '), mock: 1 },
  zero: { name: 'Coding from zero', say: 'learning to code from zero', kind: 'Learning', icon: 'sprout', hint: 'First program to first recursion', topics: 'start decide loops fns arr0 str0 rec0 lib'.split(' ') },
  dsa: { name: 'Finish DSA', say: 'finishing DSA', kind: 'Learning', icon: 'layers', hint: 'Every DSA topic in order', topics: DSA },
  cp: { name: 'Codeforces 1300 to 1600', say: 'a better contest rating', kind: 'Contests', icon: 'trophy', hint: 'Speed, counting, constructive', topics: 'craft ncr cons xor sweep bs graph dp2'.split(' ') },
  icpc: { name: 'ICPC regionals', say: 'ICPC regionals', kind: 'Contests', icon: 'medal', hint: 'Range queries, flows, geometry, team sets', topics: 'rq tree2 dp3 str2 nt flow geo icpc'.split(' ') },
};
const WORDS = [['icpc', /icpc|regional/i], ['cp', /codeforces|rating|competitive|\bcp\b|contest/i], ['campus', /campus|placement|tcs|infosys|wipro|accenture|cognizant|capgemini/i], ['zero', /zero|beginner|never (written|coded)|shuru|scratch|first time/i], ['product', /interview|google|amazon|microsoft|meta|flipkart|uber|adobe|product|[fm]aang|sde|company/i], ['dsa', /dsa|data struct|algorithm/i]];
const TWORDS = { graph: /graph/i, path: /shortest|dijkstra|union|dsu/i, dp1: /\bdp\b|dynamic/i, dp2: /knapsack|\bdp\b|dynamic/i, tree: /\btrees?\b/i, rec: /recursion|backtrack/i, bits: /\bbits?\b|xor/i, list: /linked/i, stack: /stack|queue/i, heap: /heap|priority/i, bs: /binary search|sorting/i, hash: /hash|string/i, win: /two pointer|window/i, greedy: /greedy|interval/i, design: /design|lru/i, rq: /segment|fenwick|range quer/i, flow: /flow|matching/i, geo: /geometry/i, str2: /kmp|string algo/i, arr: /arrays?|prefix/i, bst: /\bbst\b|tries?\b/i, ncr: /counting|combinator/i, nt: /number theory/i };
/** Likhi hui baat se: goal, date, mins, days, lang aur topics ke badlav. Jo nahi kaha, wo nahi lautata. English aur Hinglish. */
function read(t, now = {}) {
  const tail = () => { o.mins = Math.max(...o.wk); o.days = o.wk.flatMap((x, d) => x ? [d] : []); return rest() };
  const o = {}, low = t.toLowerCase(); let m;
  const g = WORDS.find(([, r]) => r.test(low)); if (g && !now.goal) o.goal = g[0];
  const n = w => ({ a: 1, an: 1, one: 1, ek: 1, two: 2, do: 2, three: 3, teen: 3, four: 4, chaar: 4, six: 6 }[w] ?? parseFloat(w));
  if (m = low.match(/(\d+|a|one|ek|two|do|three|teen|four|chaar|six)\s*(weeks?|hafte|hafta|months?|mahine|mahina|days?|din)\b(?!\s*(a|per) )/)) { const k = n(m[1]) * (/^(w|h)/.test(m[2]) ? 7 : /^m/.test(m[2]) ? 30 : 1); if (k >= 3 && k < 900) o.date = iso(add(today(), k)) }
  if (m = low.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/)) { const mo = MON.findIndex(x => x.toLowerCase().startsWith(m[2])); let d = new Date(today().getFullYear(), mo, +m[1]); if (d <= today()) d = new Date(d.getFullYear() + 1, mo, +m[1]); o.date = iso(d) }
  if (m = low.match(/(\d+(?:\.\d+)?|an?|one|ek|two|do|three|teen)\s*(hours?|hrs?|hr|ghante|ghanta|minutes?|mins?|min)\b/)) { const k = n(m[1]) * (/^m/.test(m[2]) ? 1 : 60); if (k >= 15 && k <= 720) o.mins = Math.round(k / 15) * 15 }
  if (m = low.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?)?\b[^\d]*?weekdays?[^\d]*(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?)\b[^\d]*weekends?/)) { const u = (v, x) => Math.min(720, Math.max(0, Math.round(v * (/^m/.test(x) ? 1 : 60) / 15) * 15)), a = u(+m[1], m[2] ?? m[4]), z = u(+m[3], m[4]); if (a + z) { o.wk = [z, a, a, a, a, a, z]; return tail() } }
  if (/weekday|mon(day)?\s*(to|-)\s*fri/.test(low)) o.days = [1, 2, 3, 4, 5]; else if (/weekend/.test(low)) o.days = [0, 6]; else if (/every ?day|daily|roz|har din/.test(low)) o.days = [0, 1, 2, 3, 4, 5, 6]; else if (/sundays? off/.test(low)) o.days = [1, 2, 3, 4, 5, 6];
  return rest();
  function rest() {
  o.lang = /c\+\+|\bcpp\b/.test(low) ? 'cpp' : /javascript|\bjs\b/.test(low) ? 'javascript' : /\bjava\b/.test(low) ? 'java' : /python/.test(low) ? 'python' : /\bin c\b/.test(low) ? 'c' : undefined; if (!o.lang) delete o.lang;
  const about = Object.keys(TWORDS).filter(k => TWORDS[k].test(t)); if (about.length) { const lv = /remove|drop|hata|skip|without/.test(low) ? 'out' : /new to|weak|kamzor|nahi aat|struggl/.test(low) ? 0 : /strong|comfortable|good at|aata hai/.test(low) ? 2 : /add|jod|include/.test(low) ? 'in' : null; if (lv !== null) o.topics = about.map(k => [k, lv]) }
  if (/lighter|halka|less|kam kar/.test(low)) o.lighter = 1;
  return o;
  }
}
const missing = p => ['goal', 'date', 'mins', 'days', 'lang'].find(k => p[k] === undefined);
const topicsOf = p => p.topics ?? GOALS[p.goal].topics.map(k => [k, 1]);
const COST = [25, 40, 60];
/** Date tak jitna samay hai, utne sawaal: har topic se bari-bari, level ke hisaab se mushkil, phir din par baante. */
function build(p, problems, done = new Set()) {
  const start = today(), end = from(p.date), dates = [], minsOn = s => { const o = (p.off ?? []).find(o => s >= o.from && s <= o.to), w = from(s).getDay(), m = p.wk ? p.wk[w] : p.days.includes(w) ? p.mins : 0; return o ? Math.min(o.mins, Math.max(m, o.mins)) : m };
  for (let d = start; d < end; d = add(d, 1)) if (minsOn(iso(d)) > 0) dates.push(iso(d)); if (!dates.length) dates.push(iso(start));
  const goal = GOALS[p.goal], mask = MASK[p.lang]; let budget = dates.reduce((n, d) => n + minsOn(d), 0); const mock = goal.mock && dates.length > 5 && p.mins >= 45; if (mock) budget -= minsOn(dates.at(-1));
  const pools = topicsOf(p).map(([k, lv]) => { const ch = new Set(TOPICS[k][1].split(' ')); const all = problems.filter(r => ch.has(r[6]) && (r[5] & mask)); const want = [[0, 0, 1, 0, 1, 2], [0, 1, 1, 0, 1, 2], [1, 2, 1, 2]][lv], by = [0, 1, 2].map(d => all.filter(r => r[3] === d).sort((a, b) => b[8] - a[8] || a[4] - b[4])); let i = 0; return { k, lv, size: all.length, got: [], next() { const t = want[i++ % want.length]; const o = [t, 1, 0, 2].map(d => by[d]); return (o.find(b => b[0]?.[8]) ?? o.find(b => b.length))?.shift() } } });
  const total = pools.reduce((s, x) => s + x.size, 0); let left = budget, on = true, count = 0; const used = new Set();
  while (on && count < 600) { on = false; for (const q of pools) for (let r = 0; r < (q.lv === 0 ? 2 : 1); r++) { const x = q.next(); if (!x || used.has(x[0]) || left < COST[x[3]] * .6) continue; used.add(x[0]); q.got.push(x); left -= COST[x[3]]; count++; on = true } }
  const tasks = pools.flatMap(q => q.got.sort((a, b) => a[3] - b[3] || a[4] - b[4]).map(x => ({ id: x[0], t: x[1], k: q.k, d: x[3], done: done.has(x[0]) })));
  const slots = mock ? dates.slice(0, -1) : dates, sum = tasks.reduce((s, x) => s + COST[x.d], 0), room = slots.reduce((n, d) => n + minsOn(d), 0) || 1, upto = []; slots.reduce((n, d) => { const v = n + minsOn(d); upto.push(sum * v / room); return v }, 0); let i = 0, acc = 0;
  for (const x of tasks) { while (acc >= upto[i] - 1 && i < slots.length - 1) i++; x.on = slots[i] ?? iso(start); acc += COST[x.d] }
  if (mock) tasks.push({ id: 'mock', t: p.goal === 'campus' ? 'Timed mock: campus coding round' : 'Timed mock: online assessment', k: 'mock', d: 1, on: dates.at(-1), done: false, mock: 1 });
  return { id: 'p' + Date.now().toString(36), picks: { ...p, topics: topicsOf(p) }, title: goal.name, kind: goal.kind, start: iso(start), date: p.date, mins: p.mins, tasks, total, topics: pools.map(q => [q.k, q.got.length]), last: tasks.at(-1)?.on };
}
window.Prep = { today, add, iso, from, long, short, hours, hs, daysWord, MON, WD, LANG, TOPICS, GOALS, COST, read, missing, topicsOf, build, DAY };
}
