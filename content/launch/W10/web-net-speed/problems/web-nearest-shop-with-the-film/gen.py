import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, s, room, q, kind = A[1], A[2], A[3], A[4], A[5]
top = 3 if kind == "tie" else rng.choice([5, 50, 1000])
print(m, s, room, q)
for _ in range(m):
    print(*[rng.randint(1, top) for _ in range(s)])
print(*[rng.randint(1, 1000) for _ in range(s)])
many = {"cycle": room + 1, "just": room, "wide": 1000000000}.get(kind, room + 1 + rng.randint(0, room + 2))
flip = {"cycle": 0, "just": 0, "gates": 0.4, "dark": 0.6}.get(kind, 0.1 if q < 1000 else 0.001)
hot = [rng.randint(1, 1000000000) for _ in range(min(5, room))]
for i in range(q):
    if i and rng.random() < flip:
        word = "close" if rng.random() < (0.75 if kind == "dark" else 0.5) else "open"
        print(word, rng.randrange(s))
        continue
    if kind in ("cycle", "just"):
        song = i % many + 1
    elif kind == "hot" and rng.random() < 0.4:
        song = rng.choice(hot)
    else:
        song = rng.randint(1, many)
    print("get", rng.randrange(m), song)
