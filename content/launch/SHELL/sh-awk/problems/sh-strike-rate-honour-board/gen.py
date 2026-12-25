import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
names = ["Aman", "Bina", "Charu", "Dev", "Esha", "Farid", "Gita", "Hari", "Ira", "Jai", "Kabir", "Leela"]
n = 3000 if kind == "big" else rng.randint(1, 9)
for _ in range(n):
    balls = rng.randint(0, 200)
    if kind == "ten":
        balls = rng.choice([9, 10, 11])
    if kind == "none":
        balls = rng.randint(0, 9)
    if kind == "tie":
        balls = rng.choice([10, 20, 40])
        runs = balls * rng.choice([1, 2]) // 1
    else:
        runs = rng.randint(0, 6 * balls)
    print(rng.choice(names), runs, balls)
