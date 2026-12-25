import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind in ("odd", "even", "rand"):
    a = rng.sample(range(1, max(n, A[3]) + 1), n)
    inv = 0
    seen = [False] * n
    pos = {v: i for i, v in enumerate(sorted(a))}
    cyc = 0
    for s in range(n):
        if not seen[s]:
            cyc += 1
            t = s
            while not seen[t]:
                seen[t] = True
                t = pos[a[t]]
    want = {"odd": 1, "even": 0}.get(kind)
    if want is not None and n > 1 and (n - cyc) % 2 != want:
        a[0], a[1] = a[1], a[0]
elif kind == "repeat":
    a = [rng.randint(1, A[3]) for _ in range(n)]
elif kind == "onepair":
    a = list(range(1, n))
    a.append(rng.randint(1, max(1, n - 1)))
    rng.shuffle(a)
elif kind == "reversed":
    a = list(range(A[3], A[3] - n, -1))
elif kind == "nearly":
    a = list(range(A[3] - n + 1, A[3] + 1))
    a[0], a[1] = a[1], a[0]
else:
    a = list(range(1, n + 1))
print(n)
print(*a)
