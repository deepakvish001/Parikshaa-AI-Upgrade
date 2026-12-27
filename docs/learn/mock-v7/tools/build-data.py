"""mock-v7/data.js, bank/*.json aur solve.json banata hai: asli problems (mock-v6 ka nichod) aur asli Core CS / Aptitude sawaal (content/launch).
Chalana: python3 docs/learn/mock-v7/tools/build-data.py"""
import json, re, glob, os, subprocess
H = os.path.dirname(os.path.abspath(__file__)); V7 = os.path.dirname(H); V6 = os.path.join(V7, '..', 'mock-v6'); L = os.path.join(V7, '..', '..', '..', 'content', 'launch')
D = json.loads(subprocess.check_output(['node', '-e', 'global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));console.log(JSON.stringify(window.DATA))', os.path.join(V6, 'data.js')], text=True))
P = json.load(open(os.path.join(V6, 'problems.json'))); by = {p[0]: p for p in P}; ch = {}
for p in P: ch.setdefault(p[6], []).append(p[0])
used, idx = [], {}
def pid(s):
    if s not in idx: idx[s] = len(used); used.append([s, by[s][1], by[s][3], by[s][2], by[s][4]])
    return idx[s]
short = lambda t: t.split(':')[0].split(' (')[0]
def stages(a, b):
    out = []
    for s in D['stages'][a:b]:
        for m, cs in s['modules']:
            subs = [[short(c[1]), [pid(x) for x in ch.get(c[0], [])]] for c in cs]
            subs = [x for x in subs if x[1]]
            if subs: out.append([m, subs])
    return out
def flat(ms): return [[m, [[None, [pid(x) for x in xs if x in by]]]] for m, xs in ms]
sheets = {k: flat(D['langs'][k]) for k in ('cpp', 'java', 'python', 'javascript')}
sheets['dsa-cpp'] = stages(4, 9); sheets['cp'] = stages(9, 14)
sheets['prep'] = flat(next(x for x in D['plans'] if x['slug'] == 'interview-75')['modules'])
first = [pid(p[0]) for p in P[:150]]
# --- sawaal
LV = {'easy': 0, 'medium': 1, 'hard': 2}; W = {'Er': 'ER', 'Sql': 'SQL', 'Nosql': 'NoSQL', 'Dns': 'DNS', 'Http': 'HTTP', 'Ip': 'IP', 'Osi': 'OSI', 'Tcp': 'TCP', 'Udp': 'UDP', 'Cpu': 'CPU', 'Acid': 'ACID', 'Hcf': 'HCF', 'Lcm': 'LCM'}
def name(s): x = s.replace('-', ' ').capitalize().split(' '); return ' '.join(W.get(w.capitalize(), w) for w in x)
def qs(area, t):
    r = [json.load(open(f)) for f in sorted(glob.glob(os.path.join(L, area, t, '*', 'item.json')))]
    return sorted((x for x in r if x.get('kind') == 'mcq'), key=lambda x: (LV[x['difficulty']], x['slug']))
CS = [['dbms', 'DBMS', 'Tables, keys, SQL, normal forms, transactions, indexes and recovery.', [['Tables and keys', ['er-and-relational-model', 'keys', 'sql-and-joins']], ['Design', ['normalization', 'indexing']], ['Transactions', ['transactions-and-acid', 'concurrency-control', 'recovery-and-logs']], ['Scale', ['nosql-and-scaling']]]],
  ['cn', 'Computer Networks', 'Layers, addresses, routing, TCP, DNS, HTTP and security.', [['The layers', ['osi-and-tcp-ip-layers', 'data-link-layer']], ['Getting there', ['ip-addressing-and-subnets', 'routing']], ['Transport', ['tcp-and-udp', 'flow-and-congestion-control']], ['The web', ['dns-and-http', 'network-security']]]],
  ['os', 'Operating Systems', 'Processes, scheduling, locks, memory, files and Linux.', [['Processes', ['processes-and-threads', 'cpu-scheduling']], ['Working together', ['synchronization', 'deadlocks']], ['Memory', ['memory-management', 'paging-and-virtual-memory']], ['Files and Linux', ['file-systems-and-disks', 'devices-and-performance', 'system-calls-and-linux']]]]]
AP = [['quant', 'Quantitative', 'Numbers, percentages, speed, work, shapes and chance.', [['Numbers', ['number-system', 'divisibility-and-remainders', 'hcf-and-lcm', 'logarithms-and-indices', 'progressions', 'algebra-and-equations']], ['Percent and money', ['percentages', 'profit-and-loss', 'simple-and-compound-interest', 'partnership']], ['Ratios and averages', ['ratio-and-proportion', 'averages', 'ages', 'mixtures-and-alligation']], ['Speed and work', ['time-speed-distance', 'trains', 'boats-and-streams', 'time-and-work', 'pipes-and-cisterns']], ['Shapes and data', ['geometry', 'mensuration', 'data-interpretation']], ['Counting and chance', ['permutations-and-combinations', 'probability', 'sets-and-venn-diagrams']]]],
  ['reasoning', 'Reasoning', 'Series, codes, seating, puzzles and arguments.', [['Series and codes', ['number-series', 'letter-series', 'coding-decoding', 'odd-one-out-and-analogy', 'input-output-machines']], ['People and places', ['blood-relations', 'direction-sense', 'ranking-and-order', 'seating-in-a-row', 'seating-in-a-circle', 'puzzles-and-schedules']], ['Logic', ['syllogisms', 'data-sufficiency', 'cubes-and-dice']], ['Arguments', ['statement-and-assumption', 'statement-and-conclusion', 'critical-reasoning', 'courses-of-action']]]],
  ['verbal', 'Verbal', 'Reading, grammar, words and order.', [['Reading', ['reading-comprehension', 'cloze-passages', 'para-jumbles']], ['Grammar', ['sentence-correction', 'error-spotting', 'prepositions-and-articles']], ['Words', ['fill-in-the-blanks', 'synonyms-and-antonyms', 'idioms-and-phrases']]]]]
os.makedirs(os.path.join(V7, 'bank'), exist_ok=True)
def area(folder, defs):
    out = []
    for k, n, l, us in defs:
        bank = []; units = []
        for u, ts in us:
            tl = []
            for t in ts:
                q = qs(folder, t); assert q, t
                tl.append([name(t), [[x['title'], LV[x['difficulty']], x.get('time_target_sec') or 60] for x in q]])
                bank.append([{'t': x['title'], 'd': LV[x['difficulty']], 's': x['stem'], 'o': x['options'], 'c': x['correct'], 'x': x['explanation']} for x in q])
            units.append([u, tl])
        json.dump(bank, open(os.path.join(V7, 'bank', k + '.json'), 'w'), ensure_ascii=False, separators=(',', ':')); out.append([k, n, l, units])
    return out
cs, apt = area('CORECS', CS), area('APTITUDE', AP)
missed = {t for t in os.listdir(os.path.join(L, 'APTITUDE')) if os.path.isdir(os.path.join(L, 'APTITUDE', t))} - {t for a in AP for u in a[3] for t in u[1]}; assert not missed, missed
plans = [[x['slug'], x['title'], x['line'], x['group'].replace('plan-', ''), flat(x['modules'])] for x in D['plans']]
det = {}
for f in glob.glob(os.path.join(V6, 'details', '*.json')): det.update(json.load(open(f)))
iv = [used[i][0] for m in sheets['prep'] for i in m[1][0][1]]; keep = 's i o k x h c'.split()
os.makedirs(os.path.join(V7, 'solve'), exist_ok=True)
for n in range(8): json.dump({s: {k: v[k] for k in keep if k in v} for s, v in det.items() if sum(map(ord, s)) % 8 == n}, open(os.path.join(V7, 'solve', f'{n}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(P, open(os.path.join(V7, 'problems.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
# editorial (75) aur har chapter ka lesson, English
def rd(f): return open(f, encoding='utf-8').read()
ed = {}
for q in iv:
    f = glob.glob(os.path.join(L, '*', '*', 'problems', q, 'editorial.md'))
    if f: ed[q] = re.sub(r'\n{3,}', '\n\n', re.sub(r'```java\n.*?```\n?', '', rd(f[0]), flags=re.S))
json.dump(ed, open(os.path.join(V7, 'editorial.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
PATH = [['zero', 'Getting started', 'Set up, write a line, and see it run.', [0]], ['first', 'First steps in code', 'Variables, decisions and loops.', [1]], ['arrays', 'Functions, arrays and strings', 'The first structures, from scratch.', [2]], ['library', 'Complexity and the library', 'How fast is fast enough, and the tools that come with the language.', [3]], ['search', 'Arrays, hashing and searching', 'The patterns most first rounds are built on.', [4]], ['stack', 'Recursion, lists and heaps', 'Functions that call themselves, and what they build.', [5]]]
os.makedirs(os.path.join(V7, 'read'), exist_ok=True); paths = []
for k, t, l, ss in PATH:
    book = {}; toc = []
    for i in ss:
        for m, chs in D["stages"][i]['modules']:
            row = []
            for c in chs:
                f = glob.glob(os.path.join(L, '*', c[0], 'lesson', 'item.json'))
                if not f: continue
                it = json.load(open(f[0])); d = os.path.dirname(f[0]); sec = []
                for x in it.get('sections', []):
                    b = x.get('body'); b = rd(os.path.join(d, b['$file'])) if isinstance(b, dict) and '$file' in b else b
                    cd = next((z['src'] for z in x.get('code', []) if z.get('lang') == 'cpp' and isinstance(z.get('src'), str)), None)
                    if isinstance(b, str): sec.append([x.get('heading', ''), b] + ([cd] if cd else []))
                if sec: book[c[0]] = {'t': c[1], 'o': it.get('outcomes', [])[:4], 's': sec}; row.append([c[0], short(c[1]), it.get('est_minutes', 25), len(ch.get(c[0], []))])
            if row: toc.append([m, row])
    json.dump(book, open(os.path.join(V7, 'read', k + '.json'), 'w'), ensure_ascii=False, separators=(',', ':')); paths.append([k, t, l, toc])
stg = [[x['id'], x['name'], sum(len(ch.get(c[0], [])) for m in x['modules'] for c in m[1]), [[m[0], [[c[0], short(c[1]), len(ch.get(c[0], []))] for c in m[1]]] for m in x['modules']], x['cf']] for x in D['stages']]
out = {'total': D['total'], 'topics': D['topics'], 'p': used, 'sheets': sheets, 'first': first, 'cs': cs, 'apt': apt, 'plans': plans, 'paths': paths, 'stages': stg, 'companies': [[c['slug'], c['name'], c['kind'], c['tests'], c.get('d', '')] for c in D['companies']]}
# Bhasha ke course: module ke andar chapter ka folder
nm = {}
def walk(o):
    if isinstance(o, dict):
        if 'slug' in o and (o.get('title') or o.get('name')): nm.setdefault(o['slug'], o.get('title') or o['name'])
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
for f in sorted(glob.glob(os.path.join(V7, '..', '..', 'content', 'curriculum', '*.json'))): walk(json.load(open(f)))
nm.update({c[0]: c[1] for p in paths for m in p[3] for c in m[1]})
def inside(ids):
    out = {}
    for i in ids: out.setdefault(by[used[i][0]][6], []).append(i)
    return [[short(nm[c]), v] for c, v in out.items()]
for k in ('cpp', 'java', 'python', 'javascript'): sheets[k] = [[m, inside(x[0][1])] for m, x in sheets[k]]
# problem -> uske chapter ka lesson (paths ka kram), nahi to -1
lsn = {c[0]: i for i, c in enumerate(c for p in paths for m in p[3] for c in m[1])}
for u in used: u.append(lsn.get(by[u[0]][6], -1))
# Padhne ke liye statement: courses, DSA aur plans ke wo problem jo solve/ me nahi (32 tukde)
want = {used[i][0] for k in ('cpp', 'java', 'python', 'javascript', 'dsa-cpp') for m in sheets[k] for q in m[1] for i in q[1]} | {used[i][0] for p in plans for m in p[4] for q in m[1] for i in q[1]}
want -= set(det); tx = {}
for f in glob.glob(os.path.join(L, '*', '*', 'problems', '*', 'item.json')) + glob.glob(os.path.join(L, '*', '*', 'item.json')):
    s = os.path.basename(os.path.dirname(f))
    if s not in want or s in tx: continue
    x = json.load(open(f)); t = lambda v: (open(os.path.join(os.path.dirname(f), v['$file']), encoding='utf-8').read() if isinstance(v, dict) and '$file' in v else v if isinstance(v, str) else '').strip()
    tx[s] = {'s': t(x.get('statement') or x.get('stem', '')) + ('\n\n```sql\n' + x['schema_sql'].strip() + '\n```' if x.get('schema_sql') else ''), 'i': t(x.get('input_format', '')), 'o': t(x.get('output_format', '')), 'k': t(x.get('constraints', '')), 'x': [[a.get('input', '')[:600], str(a.get('expected', ''))[:600], a.get('explanation', '')] for g in x.get('test_plan', []) if g.get('group') == 'samples' and not g.get('hidden') for a in g['tests'][:2]]}
os.makedirs(os.path.join(V7, 'text'), exist_ok=True)
for n in range(32): json.dump({s: v for s, v in tx.items() if sum(map(ord, s)) % 32 == n}, open(os.path.join(V7, 'text', f'{n}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('text', len(tx), 'of', len(want), 'bina namoone', sum(not v['x'] for v in tx.values()), 'khaali', sum(not v['s'] for v in tx.values()))
open(os.path.join(V7, 'data.js'), 'w').write('window.DATA=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
cnt = lambda a: [(c[1], sum(len(t[1]) for u in c[3] for t in u[1])) for c in a]
print(len(used), 'problems;', cnt(cs), cnt(apt), len(plans), 'plans')
