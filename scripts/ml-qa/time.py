#!/usr/bin/env python3
"""python3 scripts/ml-qa/time.py <problem dir> [more_solution.py ...] [--groups random_large,anti] [--cap 3]
Runs reference.py and each given program on every test of the item (inputs made by gen.py), one thread. For each: the
slowest test in CPU seconds against the limit, the peak memory, how many answers differ from the reference (numbers
compared with the item's tolerance), and the biggest input. A program is stopped at cap x the time limit. As on the judge, the address space is held to the memory limit (--mem 256 tries another)."""
import json, os, resource, subprocess, sys, tempfile, time
a = sys.argv[1:]; groups = None; cap = 3.0; memcap = None; pos = []
while a:
    x = a.pop(0)
    if x == "--groups": groups = a.pop(0).split(",")
    elif x == "--mem": memcap = int(a.pop(0))
    elif x == "--cap": cap = float(a.pop(0))
    else: pos.append(x)
d = pos[0].removesuffix("/item.json"); it = json.load(open(d + "/item.json")); lim = it["limits"]["time_ms"]["python"] / 1000; tol = it["checker"].get("tolerance")
env = dict(os.environ, OPENBLAS_NUM_THREADS="1", OMP_NUM_THREADS="1", PYTHONDONTWRITEBYTECODE="1")
gens = {g["name"]: os.path.join(d, g["src"]["$file"]) for g in it["generators"]}
tests = []
for g in it["test_plan"]:
    if groups and g["group"] not in groups: continue
    for i, t in enumerate(g.get("tests", [])): tests.append((g["group"], i, t["input"]))
    for i, args in enumerate(g.get("args", [])):
        r = subprocess.run([sys.executable, gens[g["gen"]]], input=" ".join(map(str, args)) + "\n", capture_output=True, text=True, env=env)
        if r.returncode: sys.exit("gen failed on %s: %s" % (args, r.stderr[-400:]))
        tests.append((g["group"], i, r.stdout))
def hold():
    resource.setrlimit(resource.RLIMIT_CPU, (int(lim * cap) + 1,) * 2); m = (memcap or it["limits"]["memory_mb"]) << 20; resource.setrlimit(resource.RLIMIT_AS, (m, m))
def run(prog, text):
    with tempfile.TemporaryFile("w+") as f, tempfile.TemporaryFile("w+") as out:
        f.write(text); f.seek(0); p = subprocess.Popen([sys.executable, prog], stdin=f, stdout=out, stderr=subprocess.DEVNULL, env=env, preexec_fn=hold)
        _, st, ru = os.wait4(p.pid, 0); out.seek(0); return st, ru.ru_utime + ru.ru_stime, ru.ru_maxrss / 1024, out.read()
def same(u, v):
    u, v = u.split(), v.split()
    if len(u) != len(v): return False
    for x, y in zip(u, v):
        if x == y: continue
        try: p, q = float(x), float(y)
        except ValueError: return False
        if tol is None or not abs(p - q) <= tol * max(1, abs(q)): return False
    return True
ref = {}
print("%s  limit %.1fs %dMB  tests %d  biggest input %d KB" % (it["slug"], lim, it["limits"]["memory_mb"], len(tests), max(len(t[2]) for t in tests) // 1024))
for prog in [os.path.join(d, "solutions/reference.py")] + pos[1:]:
    slow, mem, bad, over = (0, ""), 0, [], []
    for n, (g, i, text) in enumerate(tests):
        st, cpu, mb, out = run(prog, text); slow = max(slow, (cpu, "%s[%d]" % (g, i))); mem = max(mem, mb)
        if cpu > lim: over.append("%s[%d]" % (g, i))
        if prog.endswith("solutions/reference.py"): ref[n] = out
        if st != 0: bad.append("%s[%d] %s" % (g, i, "stopped at %.1fs" % cpu if cpu > lim * cap - 0.5 else "crashed"))
        elif not same(out, ref[n]): bad.append("%s[%d] differs" % (g, i))
    print("%-34s slowest %6.2fs (%.0f%% of the limit) on %s  peak %d MB%s%s" % (os.path.basename(prog), slow[0], 100 * slow[0] / lim, slow[1], mem, "  OVER THE LIMIT: " + ", ".join(over) if over else "", "  | " + "; ".join(bad[:6]) if bad else "  all answers right"))
