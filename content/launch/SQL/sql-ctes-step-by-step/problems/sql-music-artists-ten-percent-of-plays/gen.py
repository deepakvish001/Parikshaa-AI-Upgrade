# Args: seed. Prints 40 artists, 200 songs and a few thousand plays skewed towards a few artists.
import random
import sys

rng = random.Random(int(sys.stdin.readline().split()[0]))
names = ["Act %02d" % (i % 37) for i in range(1, 41)]
print("INSERT INTO artists VALUES " + ",".join("(%d,'%s',%s)" % (i, names[i - 1], rng.choice(["NULL", "'Indie'"])) for i in range(1, 41)) + ";")
owner = {s: (s - 1) % 40 + 1 for s in range(1, 201)}
print("INSERT INTO songs VALUES " + ",".join("(%d,%d,'Track %d')" % (s, a, s) for s, a in owner.items()) + ";")
weight = [30 if owner[s] in (3, 17) else 12 if owner[s] in (8, 25) else 1 for s in owner]
picks = rng.choices(list(owner), weights=weight, k=5000)
rows = ["(%d,%d,%d)" % (i, s, rng.choice([rng.randint(0, 29), 30, rng.randint(31, 300), rng.randint(31, 300)])) for i, s in enumerate(picks, 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO plays VALUES " + ",".join(rows[i:i + 250]) + ";")
