import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, pickers, tags, kind = A[1], A[2], A[3], A[4]
letters = "abcdefghABCD"
names = set()
while len(names) < pickers:
    names.add("".join(rng.choice(letters) for _ in range(rng.randint(1, 6))))
names = sorted(names)
rng.shuffle(names)
rows = []
if kind == "stairs":
    for i, name in enumerate(names):
        for t in range(1, i % tags + 2):
            rows.append((name, t))
    rows = rows[:n]
    while len(rows) < n:
        rows.append(rng.choice(rows))
    rng.shuffle(rows)
else:
    for _ in range(n):
        who = names[0] if kind == "one" else rng.choice(names)
        tag = 1 if kind == "sametag" else rng.randint(1, tags)
        rows.append((who, tag))
print(len(rows))
for name, tag in rows:
    print(name, tag)
