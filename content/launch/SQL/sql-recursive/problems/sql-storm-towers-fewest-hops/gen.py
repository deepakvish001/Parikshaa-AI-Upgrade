# Args: seed towers. A sparse mesh with loops, a few gateways and some broken links.
import random, sys
seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
ids = rng.sample(range(1, 10 * n), n)
towers = [f"({t}, 'Site {rng.randint(1, 40)}', {1 if k in (0, n // 2) else 0})" for k, t in enumerate(ids)]
links = []
def add(a, b):
    r = rng.random()
    s = "'up'" if r < 0.85 else ("'down'" if r < 0.93 else 'NULL')
    if rng.random() < 0.5:
        a, b = b, a
    links.append(f"({len(links) + 1}, {a}, {b}, {s})")
for k in range(1, n):
    add(ids[rng.randint(max(0, k - 6), k - 1)], ids[k])
for _ in range(n // 2):
    k = rng.randrange(n)
    add(ids[k], ids[min(n - 1, k + rng.randint(0, 8))])
print("INSERT INTO towers VALUES\n" + ",\n".join(towers) + ";")
print("INSERT INTO links VALUES\n" + ",\n".join(links) + ";")
