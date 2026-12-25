import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, q, kind = A[1], A[2], A[3]
first = ["Asha", "Ravi", "Meena", "Kabir", "Divya", "Imran", "Neha", "Arjun", "Sana", "Vivek"]
last = ["Rao", "Das", "Khan", "Nair", "Sen", "Jain"]
pool = []
seen = set()
letters = "abcdefghijklmnopqrstuvwxyz"
while len(pool) < r + 8:
    name = rng.choice(first) + rng.choice(letters) * rng.randint(0, 1)
    if kind == "spaces" or rng.randint(1, 3) == 1:
        name += " " + rng.choice(last) + rng.choice(letters)
    if len(pool) > len(first) * 8 or r > 50:
        name += rng.choice(letters) + rng.choice(letters)
    if name not in seen:
        seen.add(name)
        pool.append(name)
residents = pool[:r]
left = pool[r:]
share = {"allpaid": 100, "nonepaid": 0}.get(kind, 55)
fees = [n for n in residents if rng.randint(1, 100) <= share]
if kind in ("left", "mix", "spaces"):
    fees += left[: rng.randint(2, 6)]
rng.shuffle(fees)
queue = []
for _ in range(q):
    if residents and rng.randint(1, 4) > 1:
        queue.append(rng.choice(residents))
    else:
        name = rng.choice(left)
        queue.append(name)
if kind == "part" and residents:
    queue = [rng.choice(residents).split()[0] for _ in range(q)]
print(len(residents), len(fees), len(queue))
for name in residents + fees + queue:
    print(name)
