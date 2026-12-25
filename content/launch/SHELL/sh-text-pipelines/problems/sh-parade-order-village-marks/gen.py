import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, villages, kind = A[1], A[2], A[3]
pool = ["Ram", "Rampur", "ram", "Nava Gaon", "Nava", "Kheda", "amli", "Zira", "Ramgarh", "Sona Pur"]
troupes = ["mor", "Mor", "dhol wale", "dhol", "rang", "Gulal", "toli", "basant", "a", "z"]
used = pool[:villages]
print(n)
for i in range(n):
    v = rng.choice(used)
    t = rng.choice(troupes)
    if kind == "same":
        m = 7
    elif kind == "few":
        m = rng.randint(1, 3)
    elif kind == "wide":
        m = rng.choice([-1000, -10, -9, -1, 0, 1, 9, 10, 100, 1000])
    else:
        m = rng.randint(-1000, 1000)
    if kind == "back":
        t = "".join(chr(ord("z") - (i // 26 ** p) % 26) for p in (3, 2, 1, 0))
        m = rng.randint(1, 2)
    print(f"{v}:{t}:{m}")
