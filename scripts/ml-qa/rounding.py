#!/usr/bin/env python3
"""python3 scripts/ml-qa/rounding.py [--jobs 3] [--cap 30] [--all] <problem folder>...
Would a RIGHT program that only rounds differently be refused? Runs reference.py on every test as it is (the expected answer) and again with all
of its numbers in np.longdouble, and compares the two through the item's own checker, as the judge does. LAPACK has no long double: np.linalg gets
doubles there and hands back answers moved by about 1e-15 of their size. A test is refused only when it fails with the input read both ways (as a double, and in long double). Where the long-double run cannot work, the decimals of the INPUT are moved by 1e-15
instead (marked `nudged`: a refusal there can be a tie in the input itself, so look before repairing). Problems that train come first.
Prints REFUSED (test, first words that differ), CLOSE (accepted, but more than 0.6 of the tolerance used), UNCHECKED (neither run worked), then the counts; --all prints the fine ones too."""
import os
for k in ("OPENBLAS_NUM_THREADS", "OMP_NUM_THREADS"): os.environ[k] = "1"
import hashlib, json, re, resource, subprocess, sys, tempfile, types
from concurrent.futures import ThreadPoolExecutor
import numpy as np
LD = np.longdouble; NUMBER = re.compile(r"^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$")

def wide(space, twice):
    """What the program imports as numpy: a stand-in whose float64 is long double. The real one stays as it is, for its own code uses it."""
    my = types.ModuleType("numpy"); my.__path__ = np.__path__; my.__getattr__ = lambda k: getattr(np, k)
    la = types.ModuleType("numpy.linalg"); la.__getattr__ = lambda k: getattr(np.linalg, k); my.linalg = la
    def default(f, at):
        def g(*a, **k):
            if len(a) <= at and "dtype" not in k: k["dtype"] = LD
            return f(*a, **k)
        return g
    for k, at in (("zeros", 1), ("ones", 1), ("empty", 1), ("identity", 1), ("eye", 3), ("tri", 3), ("linspace", 5)): setattr(my, k, default(getattr(np, k), at))
    def exact(x):  # whole numbers and truths are averaged in double by numpy
        x = np.asarray(x); return x.astype(LD) if x.dtype.kind in "iub" else x
    for k in ("mean", "var", "std"): setattr(my, k, (lambda f: lambda a, *r, **q: f(exact(a), *r, **q))(getattr(np, k)))
    def bincount(x, weights=None, minlength=0):
        if weights is None: return np.bincount(x, minlength=minlength)
        x = np.asarray(x); out = np.zeros(max(minlength, int(x.max()) + 1 if x.size else 0), LD); np.add.at(out, x, np.asarray(weights)); return out
    my.bincount = bincount
    rng = np.random.default_rng(7)
    def lapack(f):
        def down(x): return x.astype(np.float64) if isinstance(x, np.ndarray) and x.dtype == LD else float(x) if isinstance(x, LD) else [down(y) for y in x] if type(x) in (list, tuple) else x
        def up(x):
            if isinstance(x, (np.ndarray, np.floating)) and np.asarray(x).dtype == np.float64:
                x = np.asarray(x).astype(LD); x = x * (1 + LD(1e-15) * rng.uniform(-1, 1, x.shape)); return x if x.ndim else x[()]
            return x
        def g(*a, **k):
            r = f(*map(down, a), **{n: down(v) for n, v in k.items()})
            return type(r)(*map(up, r)) if hasattr(r, "_fields") else tuple(map(up, r)) if isinstance(r, tuple) else up(r)
        return g
    for k in ("solve", "inv", "pinv", "det", "slogdet", "eig", "eigh", "eigvals", "eigvalsh", "svd", "svdvals", "qr", "cholesky", "lstsq", "matrix_rank", "cond"): setattr(la, k, lapack(getattr(np.linalg, k)))
    # twice: a decimal of the input is read as the judge's double first, so 0.6 stays the number that 3 / 5 of whole numbers gives in double.
    # Else it is read in long double, so 0.6 is what 3.0 / 5.0 gives there. An honest tie holds in one of the two; a real refusal fails in both.
    def read(f):
        def g(x, *a, **k):
            r = f(x, *a, **k); return np.asarray(f(x, dtype=np.float64)).astype(LD) if r.dtype == LD and np.asarray(x).dtype.kind in "USO" else r
        return g
    if twice: my.array, my.asarray = read(np.array), read(np.asarray)
    class number(LD):
        def __new__(cls, x=0.0): return LD(x if isinstance(x, LD) or not twice else float(x))
    space["number"] = number
    my.finfo = lambda t: np.finfo(np.float64 if t in (LD, number) else t)  # a program's own threshold for "zero" stays what it is
    dumps = json.dumps; json.dumps = lambda *a, **k: dumps(*a, **{"default": float, **k})
    my.float64 = my.double = LD; sys.modules["numpy"] = my; sys.modules["numpy.linalg"] = la

def fork(path, text, cap, variant):
    """(ok, output) of a program in a child of this process: numpy is loaded already."""
    with tempfile.TemporaryFile() as fi, tempfile.TemporaryFile() as fo:
        fi.write(text.encode()); fi.seek(0); pid = os.fork()
        if pid == 0:
            try:
                os.dup2(fi.fileno(), 0); os.dup2(fo.fileno(), 1); os.dup2(os.open(os.devnull, os.O_WRONLY), 2)
                resource.setrlimit(resource.RLIMIT_CPU, (cap, cap)); resource.setrlimit(resource.RLIMIT_AS, (4 << 30, 4 << 30))
                sys.stdin = open(0, closefd=False); sys.stdout = open(1, "w", closefd=False); sys.argv = [path]; sys.path[0] = os.path.dirname(path)
                space = {"__name__": "__main__", "__file__": path}
                if variant: wide(space, variant == "wide")
                src = open(path).read()
                if variant and "json" not in src:  # json hands out plain floats, and such programs ask for their type
                    space["float"] = space["number"]; src = re.sub(r"(dtype=|astype\(|, )float\)", r"\1np.float64)", re.sub(r"dtype=float\b", "dtype=np.float64", src))
                exec(compile(src, path, "exec"), space); sys.stdout.flush(); os._exit(0)
            except SystemExit as e: sys.stdout.flush(); os._exit(0 if e.code in (None, 0) else 1)
            except BaseException: os._exit(1)
        _, st = os.waitpid(pid, 0); fo.seek(0); return st == 0, fo.read().decode()

def nudge(text):
    """Every decimal that is not a whole number, moved by about 1e-15 of itself; equal ones stay equal."""
    def f(m):
        v = float(m[0])
        if v == int(v): return m[0]
        return repr(v * (1 + 1e-15 * (3 if hashlib.md5(m[0].lstrip("-").encode()).digest()[0] & 1 else -3)))
    return re.sub(r"(?<![\w.])-?\d+\.\d+(?![\w.])", f, text)

def judged(c, d, text, want, got):
    """(accepted, share of the tolerance used, first difference)"""
    kind = c["kind"]
    if kind == "custom":
        with tempfile.TemporaryDirectory() as t:
            for n, v in (("input.txt", text), ("expected.txt", want), ("output.txt", got)): open(os.path.join(t, n), "w").write(v)
            r = subprocess.run([sys.executable, "-I", "-S", os.path.join(d, c["source"]["$file"]), "input.txt", "expected.txt", "output.txt"], cwd=t, capture_output=True, text=True)
            return r.returncode == 0, 0, r.stdout[:80]
    if kind == "json": want, got = (re.sub(r"[\[\]{},:]", " ", x) for x in (want, got))
    tidy = lambda s: "\n".join(l.rstrip() for l in s.split("\n")).rstrip("\n")
    if kind == "exact" and tidy(want) == tidy(got): return True, 0, ""
    if kind == "unordered": want, got = ("\n".join(sorted(tidy(x).split("\n"))) for x in (want, got))
    e, a = want.split(), got.split(); tol = c.get("tolerance"); used = 0; bad = None; n = 0
    if len(e) != len(a): return False, 9, "%d words against %d" % (len(e), len(a))
    for x, y in zip(e, a):
        if x == y: continue
        if tol and NUMBER.match(x) and NUMBER.match(y):
            u = abs(float(x) - float(y)) / (tol * max(1, abs(float(x)))); used = max(used, u)
            if u <= 1 + 1e-9: continue
        n += 1; bad = bad or "%s -> %s" % (x, y)
    return bad is None, used, "%s (%d of %d words)" % (bad, n, len(e)) if bad else ""

def problem(d, cap):
    it = json.load(open(d + "/item.json")); ref = d + "/solutions/reference.py"; gens = {g["name"]: os.path.join(d, g["src"]["$file"]) for g in it.get("generators", [])}
    refused, close, unchecked, nudged, count = [], [], [], 0, 0
    for g in it["test_plan"]:
        tests = [t["input"] for t in g.get("tests", [])]
        for a in g.get("args", []):
            ok, t = fork(gens[g["gen"]], " ".join(map(str, a)) + "\n", 60, None); tests.append(t if ok else None)
        for i, text in enumerate(tests):
            at = "%s[%d]" % (g["group"], i); count += 1
            if isinstance(text, dict): text = open(os.path.join(d, text["$file"])).read()
            ok, want = fork(ref, text, 30, None) if text is not None else (False, "")
            if not ok: unchecked.append(at + " (the reference itself)"); continue
            ok, got = fork(ref, text, cap, "wide"); how = ""
            if not ok:
                ok, got = fork(ref, nudge(text), 30, None); how = " nudged"; nudged += 1
                if not ok: unchecked.append(at); continue
            fine, used, first = judged(it["checker"], d, text, want, got)
            if not fine and not how:
                ok, got = fork(ref, text, cap, "wider")
                if ok: fine, used, first = judged(it["checker"], d, text, want, got)
            if not fine: refused.append("%s%s: %s" % (at, how, first))
            elif used > 0.6: close.append("%s%s %.2f" % (at, how, used))
    kind = "REFUSED" if refused else "CLOSE" if close else "UNCHECKED" if unchecked else "ok"
    say = "%-9s %s %s %s  %d tests%s" % (kind, d.split("/launch/")[-1].split("/")[0], it["slug"], it["level"], count, ", %d nudged" % nudged if nudged else "")
    for n, l in (("refused", refused), ("close", close), ("unchecked", unchecked)):
        if l: say += "\n    %s: %s%s" % (n, "; ".join(l[:4]), "; and %d more" % (len(l) - 4) if len(l) > 4 else "")
    return kind, say

def trains(d):
    s = open(d + "/solutions/reference.py").read(); return -len(re.findall(r"epoch|\bsteps?\b|\blr\b|\brate\b|grad|train|\bfit\b", s)) if re.search(r"for \w+ in range\(", s) else 1

if __name__ == "__main__":
    a = sys.argv[1:]; jobs, cap, every, one = 3, 30, False, False; dirs = []
    while a:
        x = a.pop(0)
        if x == "--jobs": jobs = int(a.pop(0))
        elif x == "--cap": cap = int(a.pop(0))
        elif x == "--all": every = True
        elif x == "--one": one = True
        else: dirs.append(os.path.abspath(x.removesuffix("/item.json").rstrip("/")))
    if one:  # a worker: one problem in a process of its own, so that os.fork stays clean of threads
        kind, say = problem(dirs[0], cap); print(kind); print(say); sys.exit()
    counts = {}
    def run(d):
        r = subprocess.run([sys.executable, "-B", os.path.abspath(__file__), "--one", "--cap", str(cap), d], capture_output=True, text=True); kind, _, say = r.stdout.partition("\n")
        return (kind, say) if say else ("BROKEN", "BROKEN    %s %s" % (d.split("/launch/")[-1], r.stderr.strip()[-160:]))
    with ThreadPoolExecutor(jobs) as pool:
        for kind, say in pool.map(run, sorted(dirs, key=trains)):
            counts[kind] = counts.get(kind, 0) + 1
            if every or kind != "ok": print(say.rstrip(), flush=True)
    print(" ".join("%s:%d" % x for x in sorted(counts.items())))
