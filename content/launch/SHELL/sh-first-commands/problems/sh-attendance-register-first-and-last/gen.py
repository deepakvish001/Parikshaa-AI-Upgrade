import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["asha", "Ravi", "meena", "KABIR", "zoya", "Arjun", "neel", "Tara", "dev", "Isha", "om"]
print_rows = []
for i in range(n):
    count = 1 if kind == "single" else rng.randint(2, 3)
    name = rng.choice(words)
    for _ in range(count - 1):
        name += " " * (rng.randint(2, 6) if kind == "gaps" else rng.choice([1, 1, 2])) + rng.choice(words)
    if kind == "same":
        name = "Asha  Rao"
    print(name[:40].strip())
