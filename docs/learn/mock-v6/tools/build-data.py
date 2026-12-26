"""Mock ka data repo ke asli content se: data.js (courses, plans, companies), problems.json (poori list), details/ (kuch poore sawaal, 16 tukde).
Chalana: python3 docs/learn/mock-v6/tools/build-data.py   (repo ke root se; SIMPLE_ICONS=<simple-icons ka icons folder> ho to company marks bhi)"""
import json, glob, os, re, collections
C, L, OUT = 'docs/content/curriculum/', 'content/launch/', 'docs/learn/mock-v6/'
load = lambda p: json.load(open(p, encoding='utf8'))
TOPICS = [('Arrays', 'arrays matrix matrices prefix-sums prefix-sum intervals'), ('Strings', 'strings string-hashing kmp z-function palindromes suffix-array'), ('Hashing', 'hashing hash-map hash-set'), ('Two pointers', 'two-pointers sliding-window'), ('Binary search', 'binary-search'), ('Sorting', 'sorting divide-and-conquer'), ('Greedy', 'greedy constructive'), ('Recursion', 'recursion backtracking'), ('Linked list', 'linked-list linked-lists'), ('Stack and queue', 'stack stacks queue queues deque monotonic-stack expressions'), ('Heap', 'heap heaps priority-queue'), ('Trees', 'trees tree binary-tree bst trie lca'), ('Graphs', 'graphs graph dsu shortest-paths flows matching'), ('Dynamic programming', 'dynamic-programming dp'), ('Bits', 'bit-manipulation bits bitmask'), ('Number theory', 'number-theory modular-arithmetic math maths arithmetic'), ('Combinatorics', 'combinatorics probability counting game-theory'), ('Range queries', 'segment-tree fenwick-tree offline-queries sparse-table range-queries'), ('Geometry', 'geometry'), ('Loops and basics', 'loops while-loop for-loop nested-loops conditions if-else pattern-printing output simulation implementation functions'), ('Design', 'design data-structures'), ('OOP and language', 'classes inheritance exceptions collections pointers dynamic-memory generics'), ('SQL', 'sql joins window-functions subqueries filtering'), ('Data tools', 'pandas numpy concurrency')]
T = {w: i for i, (_, ws) in enumerate(TOPICS) for w in ws.split()}
MASK = {'c': 1, 'cpp': 2, 'java': 4, 'python': 8, 'javascript': 16}
DIFF = {'easy': 0, 'medium': 1, 'hard': 2}
FOLDER_TOPIC = {'SQL': 22, 'PANDAS': 23, 'NUMPY': 23, 'CONCURRENCY': 23, 'SHELL': 23, 'C': 21, 'CPP': 21, 'JAVA': 21, 'PYTHON': 21, 'JAVASCRIPT': 21, 'MATHS': 15}
rows, src, per = [], {}, collections.Counter()
for p in sorted(glob.glob(L + '*/*/problems/*/item.json')):
    folder, ch, _, slug = p[len(L):].split('/')[:4]
    if folder == 'COMPANIES': continue  # mocks ke sawaal list me nahi dikhte
    d = load(p); words = d['tags'].get('topics', []) + d['tags'].get('patterns', [])
    t = next((T[w] for w in words if w in T), FOLDER_TOPIC.get(folder, 19))
    if folder in ('SQL', 'PANDAS', 'NUMPY', 'CONCURRENCY', 'SHELL'): t = FOLDER_TOPIC[folder]
    mask = sum(MASK.get(l, 0) for l in d.get('languages', [])) or (32 if folder == 'SQL' else 0)
    rows.append([slug, d['title'], t, DIFF[d['difficulty']], d.get('rating') or 0, mask, ch, folder]); src[slug] = p; per[ch] += 1
order = {'S%d' % i: i for i in range(14)}
# Kram: main course ke chapter jis tarah padhaye jaate hain ("Hello" se shuru), har chapter me aasaan se mushkil; phir bhasha, SQL, baaki tracks
chs = [c['slug'] for l in load(C + 'dsa-cp.json')['levels'] for m in l['modules'] for c in m['chapters']]; chi = {c: i for i, c in enumerate(chs)}
tail = {f: 400 + i for i, f in enumerate(['CLASSICS', 'C', 'CPP', 'JAVA', 'PYTHON', 'JAVASCRIPT', 'MATHS', 'SQL', 'NUMPY', 'PANDAS', 'SHELL', 'CONCURRENCY'])}
FIRST = ['namaste-board']
rows.sort(key=lambda r: (r[0] not in FIRST, chi.get(r[6], tail.get(r[7], 390)), r[3], r[4], r[6], r[0]))
plans = load(C + 'study-plans.json')['plans']; bys = {p['slug']: p for p in plans}
pick = []
for s in ('interview-75', 'first-50'):
    pick += [x for m in bys[s]['modules'] for x in m['problems']]
pick.append('container-max-water'); LEAD = set(pick); seen = collections.Counter(r[6] for r in rows if r[0] in set(pick))
for r in rows:  # har chapter me kuch poore sawaal: DSA me 5, baaki me 1-2
    if r[7] in order and seen[r[6]] < (5 if r[7] in ('S4', 'S5', 'S6', 'S7') else 2 if order[r[7]] < 10 else 1) and r[0] not in pick: pick.append(r[0]); seen[r[6]] += 1
det = {}
for s in dict.fromkeys(pick):
    if s not in src: continue
    d = load(src[s]); base = os.path.dirname(src[s]); f = lambda v: open(f"{base}/{v['$file']}", encoding='utf8').read() if isinstance(v, dict) and '$file' in v else (v if isinstance(v, str) else '')
    if 'test_plan' not in d:
        det[s] = {'s': f(d.get('statement', '')), 'x': [], 'h': d.get('hints', [])[:3]}; continue
    sm = next((g['tests'] for g in d['test_plan'] if g['group'] == 'samples'), [])[:3]; tl = d.get('limits', {}).get('time_ms', {})
    det[s] = {**({'g': [hg['title'], f(hg['statement'])]} if (hg := d.get('translations', {}).get('hi-Latn')) and s in LEAD and hg.get('statement') else {}), **({'c': {l: f(v) for l, v in d.get('starters', {}).items() if l != 'c'}} if s in LEAD else {}), 's': f(d['statement']), 'i': f(d.get('input_format', '')), 'o': f(d.get('output_format', '')), 'k': f(d.get('constraints', '')), 'x': [[a.get('input', '')[:400], a.get('expected', '')[:300], a.get('explanation', '')] for a in sm],
              'h': d.get('hints', [])[:3], 't': [tl.get(l, 0) for l in ('cpp', 'java', 'python', 'javascript')], 'w': (d['tags'].get('topics', []) + d['tags'].get('patterns', []))[:5], 'n': sum(len(g.get('tests', [])) for g in d['test_plan'])}
for r in rows: r.append(1 if r[0] in det and det[r[0]].get('x') else 0)
line = lambda xs: '[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in xs) + '\n]\n'
open(OUT + 'problems.json', 'w', encoding='utf8').write(line(rows))
os.makedirs(OUT + 'details', exist_ok=True); shard = lambda x: sum(map(ord, x)) % 16  # app.js me yahi hisaab
for i in range(16): open(f'{OUT}details/{i}.json', 'w', encoding='utf8').write(json.dumps({k: v for k, v in det.items() if shard(k) == i}, ensure_ascii=False, separators=(',', ':')))
# main course ke stages, English naam ke saath
stages = []
SN = ['Getting started', 'Foundations 1', 'Foundations 2', 'Complexity and the library', 'DSA 1', 'DSA 2', 'DSA 3', 'Dynamic programming', 'Interview mastery', 'Pupil to Specialist', 'Specialist to Expert', 'Expert to Candidate Master', 'Contest craft and ICPC', 'Candidate Master to Master']
for i, s in enumerate(load(C + 'dsa-cp.json')['levels']):
    o = load(f"{C}outlines/{s['id']}.json") if os.path.exists(f"{C}outlines/{s['id']}.json") else {}
    ms = []
    for m in s['modules']:
        cs = []
        for c in m['chapters']:
            t, a = o.get(c['slug'], {}).get('title', ''), o.get(c['slug'], {}).get('about', '')
            lf = f"{L}{s['id']}/{c['slug']}/lesson/item.json"
            if os.path.exists(lf):
                j = load(lf); t = j['title']; ob = j.get('objectives') or j.get('outcomes') or []
                a = ob[0] if ob and isinstance(ob[0], str) else a
            a = re.split(r'(?<=[^\s.][.!?]) (?=[A-Z])', a)[0]; a = re.sub(r'^can (\w)', lambda k: k[1].upper(), a)
            cs.append([c['slug'], t, a, per[c['slug']], 1 if os.path.exists(lf) else 0])
        ms.append([m['title_en'], cs])
    stages.append({'id': s['id'], 'name': SN[i], 'cf': s.get('target', ''), 'modules': ms})
langs = {}
for t in load(C + 'language-tracks.json')['tracks']:
    if t['slug'] not in ('learn-c', 'learn-cpp', 'learn-java', 'learn-python', 'learn-javascript'): continue
    ms = []
    for m in t['modules']:
        ps = [x for x in m.get('reuse', []) if isinstance(x, str)]
        for c in m.get('chapters', []): ps += [r[0] for r in rows if r[6] == c['slug']]
        ms.append([m['title'], [x for x in ps if x in src]])
    langs[t['slug'][6:]] = ms
comp = []
icons = os.environ.get('SIMPLE_ICONS', ''); old = {}
if not icons and os.path.exists(OUT + 'data.js'):
    old = {c['slug']: c for c in json.loads(re.search(r'companies: (\[.*?\]),\n', open(OUT + 'data.js', encoding='utf8').read()).group(1))}
for c in load(C + 'company-mocks.json')['companies']:
    e = {'slug': c['slug'], 'name': c['name'], 'kind': c['kind'], 'tests': [[t['title'], t['minutes'], len(t['slots'])] for t in c['tests']]}
    f = f"{icons}/{c['slug'].replace('-', '')}.svg"
    if icons and os.path.exists(f): e['d'] = re.search(r' d="([^"]+)"', open(f).read()).group(1)
    elif c['slug'] in old and 'd' in old[c['slug']]: e['d'] = old[c['slug']]['d']
    comp.append(e)
cnt = collections.Counter(r[2] for r in rows)
with open(OUT + 'data.js', 'w', encoding='utf8') as w:
    w.write('// Banaya gaya: tools/build-data.py. Haath se mat badlo.\nwindow.DATA = {\n')
    J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    w.write(f"total: {len(rows)},\ntopics: {J([[n, cnt[i]] for i, (n, _) in enumerate(TOPICS)])},\nstages: {J(stages)},\nlangs: {J(langs)},\ncompanies: {J(comp)},\nplans: {J([{'slug': p['slug'], 'group': p['group'], 'lang': p['codeLang'], 'title': p['title'], 'line': p['line'], 'modules': [[m['title'], m['problems']] for m in p['modules']]} for p in plans])}\n}};\n")
print(len(rows), 'problems;', len(det), 'full;', {f: os.path.getsize(OUT + f) // 1024 for f in ('data.js', 'problems.json', 'details/0.json')}, 'KB'); print([(n, cnt[i]) for i, (n, _) in enumerate(TOPICS)])
