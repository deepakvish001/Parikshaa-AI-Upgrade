"""mock-v7/data.js banata hai: asli problems (mock-v6 ka nichod) aur asli Core CS / Aptitude sawaal (content/launch).
Chalana: python3 docs/learn/mock-v7/tools/build-data.py"""
import json, re, glob, os, subprocess
H = os.path.dirname(os.path.abspath(__file__)); V7 = os.path.dirname(H); V6 = os.path.join(V7, '..', 'mock-v6'); L = os.path.join(V7, '..', '..', '..', 'content', 'launch')
D = json.loads(subprocess.check_output(['node', '-e', 'global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));console.log(JSON.stringify(window.DATA))', os.path.join(V6, 'data.js')], text=True))
P = json.load(open(os.path.join(V6, 'problems.json'))); by = {p[0]: p for p in P}; ch = {}
for p in P: ch.setdefault(p[6], []).append(p[0])
used, idx = [], {}
def pid(s):
    if s not in idx: idx[s] = len(used); used.append([s, by[s][1], by[s][3], by[s][2]])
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
cs = [[k, n, l, [[u, [[name(t), [[q['title'], LV[q['difficulty']]] for q in qs('CORECS', t)]] for t in ts]] for u, ts in us]] for k, n, l, us in CS]
AS = {'aptitude-quant': 'Quantitative', 'aptitude-logical': 'Reasoning', 'aptitude-verbal': 'Verbal'}; apt = {k: [] for k in AS}
for t in sorted(os.listdir(os.path.join(L, 'APTITUDE'))):
    if not os.path.isdir(os.path.join(L, 'APTITUDE', t)): continue
    r = qs('APTITUDE', t)
    if r: apt[r[0]['section']].append([t, name(t), [sum(LV[q['difficulty']] == i for q in r) for i in range(3)]])
def full(area, t, ok=lambda q: True):
    out = []
    for q in qs(area, t):
        if ok(q) and isinstance(q.get('correct'), int) and len(q['options']) == 4 and '|' not in q['stem'] and '```' not in q['stem'] and len(q['stem']) < 520: out.append({'t': q['title'], 'd': LV[q['difficulty']], 'k': name(t), 's': q['stem'], 'o': q['options'], 'c': q['correct'], 'x': q['explanation']})
    return out
QT = ['percentages', 'profit-and-loss', 'time-and-work', 'ratio-and-proportion', 'number-series', 'coding-decoding', 'blood-relations', 'sentence-correction', 'averages', 'probability']
quick = [next((q for q in full('APTITUDE', t) if q['d'] == (i % 3 > 1)), full('APTITUDE', t)[0]) for i, t in enumerate(QT)]
bank = {'percentages': full('APTITUDE', 'percentages')[:10], 'dbms': full('CORECS', 'transactions-and-acid')[:10], 'cn': full('CORECS', 'tcp-and-udp')[:10], 'os': full('CORECS', 'cpu-scheduling')[:10], 'quick': quick}
out = {'total': D['total'], 'topics': [t[0] for t in D['topics']], 'p': used, 'sheets': sheets, 'first': first, 'cs': cs, 'apt': [[AS[k], v] for k, v in apt.items()], 'bank': bank, 'companies': len(D['companies'])}
open(os.path.join(V7, 'data.js'), 'w').write('window.DATA=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(used), 'problems;', {k: sum(len(s[1]) for m in v for s in m[1]) for k, v in sheets.items()}, [(c[1], sum(len(t[1]) for u in c[3] for t in u[1])) for c in cs], [(a[0], len(a[1]), sum(sum(t[2]) for t in a[1])) for a in out['apt']], {k: len(v) for k, v in bank.items()})
