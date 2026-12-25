import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
for k in range(t):
    m = total // t
    if kind == "mix" and rng.randint(0, 4) == 0:
        m = rng.randint(0, 2)
    b = rng.randint(1, 20 if total > 100 else 3)
    codes = ["a%d" % i for i in range(1, b + 1)]
    hi = {"rich": 100, "empty": 0, "tries": 1}.get(kind, 3)
    lo = 100 if kind == "rich" else 0
    stock = {c: rng.randint(lo, hi) for c in codes}
    rows = [(c, stock[c]) for c in codes]
    ops = []
    for i in range(m):
        r = rng.randint(1, 100)
        c = rng.choice(codes)
        if kind == "tries":
            ops.append("try " + (c if r < 85 else "zz"))
            continue
        safe = kind in ("rich", "safe", "late", "closing")
        op = "take" if r <= 40 else "give" if r <= 65 else "try"
        if safe and op == "take" and stock[c] == 0:
            op = "try"
        if op != "give" and stock[c] > 0:
            stock[c] -= 1
        elif op == "give":
            stock[c] += 1
        if not safe and rng.randint(1, 30) == 1:
            c = "zz"
        ops.append(op + " " + c)
    if kind == "late" and ops:
        ops[-1] = "take zz"
    if kind == "closing" and ops:
        ops[rng.randint(len(ops) // 2, len(ops) - 1)] = "close %d" % rng.randint(0, 9)
    if kind == "mix" and ops and rng.randint(0, 2) == 0:
        ops[rng.randint(0, len(ops) - 1)] = "close %d" % rng.randint(0, 9)
    print(b, len(ops))
    for c, v in rows:
        print(c, v)
    for o in ops:
        print(o)
