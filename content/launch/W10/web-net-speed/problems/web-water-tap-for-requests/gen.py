import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, q, kind = A[1], A[2], A[3]
names = ["asha", "ravi", "h12", "constructor", "meena", "b", "tostring", "7"]
out = [str(t)]
for _ in range(t):
    b, r, s = rng.randint(1, 8), rng.randint(1, 6), rng.randint(1, 12)
    if kind == "tenth":
        b, r, s = rng.randint(1, 5), rng.choice([1, 3, 7]), rng.choice([3, 6, 7, 10, 49, 90, 100])
    if kind in ("big", "quiet"):
        b, r, s = rng.randint(1, 1000000), rng.randint(1, 1000000), rng.randint(1, 86400)
    if kind == "slow":
        b, r, s = 1000000, 1, 86400
    n = q if kind in ("big", "quiet", "slow") or t == 1 else rng.randint(1, q)
    now = rng.randint(0, 5) if kind != "quiet" else 0
    people = rng.sample(names, rng.randint(1, 3 if n < 100 else 8))
    if kind == "crowd":
        people = ["p%d" % i for i in range(max(1, n // 3))]
    room = (1000000000 - now) // n
    out.append("%d %d %d %d" % (b, r, s, n))
    for i in range(n):
        out.append("%d %s %d" % (now, rng.choice(people), min(2000000, max(1, rng.choice([1, 1, 2, b, b - 1, b + 1, rng.randint(1, b)] if kind != "tenth" else [1, 1, 1, 2, b])))))
        step = rng.choice([0, 0, 1, 1, 2, 3, 7, rng.randint(0, 40)])
        if kind == "tenth":
            step = rng.choice([1, 1, 1, 1, 2, 3])
        if kind == "big":
            step = rng.choice([0, 1, s // 2, s, b * s // r // 2])
        if kind == "quiet":
            step = room
        if kind == "slow":
            step = rng.choice([0, 1, 86399, 86400, room])
        now = min(1000000000, now + min(step, room))
print("\n".join(out))
