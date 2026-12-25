import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["learn", "play", "read", "share", "be kind", "work hard", "never give up", "stay calm"]
odd = ["100%", "50% more", "a\\nb", "up\\down", "%s", "yes!", "it's me", "A-1", "x, y.", "\\t", "%d days"]
print(n)
for i in range(n):
    pool = words if kind == "plain" else odd if kind == "odd" else words + odd
    parts = [rng.choice(pool) for _ in range(rng.randint(1, 3))]
    gap = "   " if kind == "gaps" else rng.choice([" ", " ", "  "])
    motto = gap.join(parts)[:60].strip()
    roll = rng.randint(1, 9) if kind == "small" else rng.randint(100, 999) if kind == "full" else rng.randint(1, 999)
    print(roll, motto)
