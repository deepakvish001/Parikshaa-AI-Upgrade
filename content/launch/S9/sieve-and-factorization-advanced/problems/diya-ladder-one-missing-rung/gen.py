import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
def primefac():
    return rng.choice([2, 2, 2, 3, 3, 5, 7])
if kind == "random":
    values = rng.sample(range(1, top + 1), min(n, top))
elif kind == "dense":
    values = list(range(1, min(n, top) + 1))
    rng.shuffle(values)
elif kind == "multiples":
    step = rng.choice([4, 6, 12])
    values = [step * v for v in rng.sample(range(1, top // step + 1), min(n, top // step))]
else:
    found = set()
    for _ in range(20 * n):
        if len(found) >= n:
            break
        x = rng.choice([1, 1, 2, 3, 5])
        gaps = {"onegap": 1, "gaps": 3, "square": 2, "plain": 0}[kind]
        while x <= top and len(found) < n:
            found.add(x)
            step = primefac()
            if gaps and rng.random() < 0.3:
                other = step if kind == "square" else primefac()
                step *= other
                gaps -= 1
            x *= step
    values = list(found)
    rng.shuffle(values)
print(len(values))
print(*values)
