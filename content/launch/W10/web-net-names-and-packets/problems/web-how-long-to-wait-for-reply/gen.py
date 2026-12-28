import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = {"quick": 150, "slow": 100000, "hill": 6000}.get(kind, 2500)
middle = rng.randint(1, top)
out = []
for i in range(n):
    x = rng.random()
    if kind == "quick":
        word = "timeout" if x < 0.4 else "again" if x < 0.5 else "once"
    elif kind == "late":
        word = ("timeout" if x < 0.4 else "again") if i < n // 2 else "once"
    elif kind == "storm":
        word = "timeout" if x < 0.75 else "again" if x < 0.85 else "once"
    elif kind == "calm":
        word = "once"
    else:
        word = "timeout" if x < 0.2 else "again" if x < 0.4 else "once"
    if word == "timeout":
        out.append(word)
        continue
    if kind == "calm":
        r = middle
    elif kind == "hill":
        r = max(1, min(100000, middle + rng.randint(-middle // 5, middle // 5) + (rng.randint(0, 30000) if rng.random() < 0.05 else 0)))
    elif kind == "ends":
        r = rng.choice([1, 100000])
    else:
        r = rng.randint(1, top)
    out.append("%s %d" % (word, r))
print(n)
print("\n".join(out))
