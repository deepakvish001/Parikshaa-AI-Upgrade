import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def bench(n, full):
    return "".join(rng.choice("AABO") if rng.random() < full else "." for _ in range(n))
def shuffle_side(s, rng):
    out = list(s)
    for side in (0, 1):
        spots = list(range(side, len(s), 2))
        letters = [s[i] for i in spots if s[i] != "."]
        chosen = sorted(rng.sample(spots, len(letters)))
        for i in spots:
            out[i] = "."
        for i, c in zip(chosen, letters):
            out[i] = c
    return "".join(out)
if kind == "good":
    s = bench(n, 0.5)
    t = shuffle_side(s, rng)
elif kind == "dense":
    s = bench(n, 0.8)
    t = shuffle_side(s, rng)
elif kind == "swapped":
    s = bench(n, 0.6)
    t = list(shuffle_side(s, rng))
    spots = [i for i in range(n) if t[i] != "."]
    if len(spots) > 1:
        i, j = rng.sample(spots, 2)
        t[i], t[j] = t[j], t[i]
    t = "".join(t)
elif kind == "random":
    s = bench(n, 0.4)
    t = bench(n, 0.4)
elif kind == "same":
    s = bench(n, 0.7)
    t = s
elif kind == "across":
    half = n // 2
    s = "A" * half + "." * (n - half)
    t = "." * (n - half) + "A" * half
    if (n - half) % 2 == 1:
        t = "." * (n - half - 1) + "A" * half + "."
elif kind == "groups":
    q = n // 4
    s = "AABB" * (q // 2) + "." * (n - 4 * (q // 2))
    t = "." * (n - 4 * (q // 2)) + "AABB" * (q // 2)
    if (n - len("AABB" * (q // 2))) % 2 == 1:
        t = "." * (n - 4 * (q // 2) - 1) + "AABB" * (q // 2) + "."
elif kind == "wrongside":
    s = "A" + "." * (n - 1)
    t = ".A" + "." * (n - 2)
else:
    s = t = "." * n
print(s)
print(t)
