import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, hosts, kind = A[1], A[2], A[3]
names = ["shop.example", "img.example", "a", "cdn-1.test", "fonts.test", "b.example"] + ["h%d" % i for i in range(hosts)]
names = names[:hosts] if n <= 10000 else (["a", "b", "c", "d"] + names[-hosts:])[:hosts]
setup = rng.choice([0, 5, 10, 50])
if kind == "big":
    setup = 1000
rows = []
for i in range(1, n + 1):
    ms = rng.choice([5, 10, 10, 20, 20, 30, 50])
    pr = rng.randint(1, 4)
    host = rng.choice(names)
    count = rng.choice([0, 1, 1, 2, 3, 5])
    low = 1
    if kind == "wide":
        count = 0 if i == 1 else 1
    if kind == "flat":
        count = 0
    if kind == "chain":
        count, low = rng.choice([1, 1, 2]), max(1, i - 3)
    if kind == "big":
        ms, pr, count = rng.randint(1, 1000000), rng.randint(1, 9), rng.choice([0, 0, 1])
    if kind == "line":
        ms, count, low = 1000000, 1, max(1, i - 1)
    if kind == "same":
        ms, pr = 10, rng.randint(1, 3)
        setup = rng.choice([0, 10])
        low = max(1, i - 12)
    if kind == "pile":
        ms, pr, count = rng.randint(1, 60), rng.randint(1, 9), 0
    if n > 10000:
        count = min(count, 2)
    top = i - 1
    if kind == "wide":
        top = min(top, 1 + n // 20)
    count = min(count, max(0, top - low + 1))
    needs = sorted(rng.sample(range(low, top + 1), count)) if count else []
    rows.append("%s %d %d %s" % (host, ms, pr, ",".join(map(str, needs)) or "-"))
print(n, setup)
print("\n".join(rows))
