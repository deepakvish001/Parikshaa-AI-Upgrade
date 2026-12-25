import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

e, kind = A[1], A[2]
big = e > 100
hn = ["ganga", "yamuna", "kaveri", "narmada", "godavari", "tapti", "krishna", "indus"]
mn = ["breakfast", "lunch", "snacks", "dinner", "milk", "feast"]
m = rng.randint(1, 4)
s = min(2000, max(1, e // 3)) if big else rng.randint(1, 6)
if kind == "noreg":
    s = 0
if kind == "norate":
    m = 0
meals = rng.sample(mn, m)
pool = 2000 if big else 9
rolls = rng.sample(range(1, pool * 3), s)
names = rng.sample(hn, len(hn) if big else 3)
print(m, s, e)
for x in meals:
    print(x, rng.choice([10, 20]) if kind == "ties" else rng.randint(0, 500 if big else 40))
for r in rolls:
    print(r, rng.choice(names))
for _ in range(e):
    r = rng.choice(rolls) if rolls and rng.randint(1, 8) > 1 else rng.randint(1, pool * 3)
    x = rng.choice(meals) if meals and rng.randint(1, 8) > 1 else rng.choice(mn)
    if kind == "repeat" and rolls:
        r = rolls[rng.randint(0, min(2, len(rolls) - 1))]
    print(r, x)
