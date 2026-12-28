import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
IDEM = ["GET", "HEAD", "OPTIONS", "PUT", "DELETE"]
out = [str(t)]
for _ in range(t):
    method = rng.choice(IDEM + ["POST", "PATCH", "POST"])
    tries = rng.randint(1, top)
    base = rng.choice([1, 3, 7, 50, 100, 250, 333, 1000])
    cap = base * rng.choice([1, 2, 3, 5, 8, 20, 1000])
    if kind == "long":
        tries, base = top, rng.choice([1, 2, 3, 5])
        cap = rng.choice([1000, 777, 60000])
        method = rng.choice(IDEM)
    if kind == "most":
        tries, base, cap = top, rng.randint(1, 3600000), 3600000
    cap = min(cap, 3600000)
    codes = ["429", "503", "502", "504", "0"]
    if kind == "long":
        codes = ["503", "502", "0"]
    if kind == "most":
        codes = ["503", "429"]
    percent = [rng.choice([0, 100, 50, 33, 67, rng.randint(0, 100)]) for _ in range(tries)]
    if kind in ("long", "most"):
        percent = [rng.randint(1, 100) for _ in range(tries)]
    stop = rng.randint(0, tries + 2) if kind != "long" else tries
    answers = []
    for i in range(tries):
        c = rng.choice(codes)
        if i == stop:
            c = rng.choice(["200", "201", "404", "500", "501", "400", "409", "301"])
        elif c in ("429", "503") and rng.random() < (0.1 if kind == "long" else 0.8 if kind == "asked" else 0.4):
            c += ":%d" % rng.choice([0, 1, 2, 3, 5, 10, 60] if kind != "most" else [1, 100, 5000, 100000])
        answers.append(c)
    # a last time that sits on, just before or far after one of the tries
    now, marks = 0, [0]
    for i in range(tries):
        c, _, h = answers[i].partition(":")
        now += max(min(cap, base * 2 ** i) * percent[i] // 100, int(h or 0) * 1000)
        marks.append(now)
    last = 1000000000
    if kind == "edge" or (kind not in ("long", "most") and rng.random() < 0.5):
        last = max(0, rng.choice(marks) - rng.choice([0, 0, 1]))
    out += ["%s %d %d %d %d" % (method, base, cap, tries, min(last, 1000000000)), " ".join(map(str, percent)), " ".join(answers)]
print("\n".join(out))
