import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["poha", "idli", "dal", "rice", "roti", "paneer", "kheer", "chai", "upma", "rajma"]
rows = []
for i in range(n):
    rows.append("" if rng.randint(1, 10) == 1 else " ".join(rng.choice(words) for _ in range(rng.randint(1, 3))))
if rows and rows[-1] == "":
    rows[-1] = "curd"
a, b = sorted((rng.randint(1, max(1, n)), rng.randint(1, max(1, n))))
if kind == "past":
    b = n + rng.randint(1, 5)
if kind == "beyond":
    a = n + rng.randint(1, 4)
    b = a + rng.randint(0, 4)
if kind == "one":
    b = a
if kind == "whole":
    a, b = 1, max(1, n)
print(a, b)
for row in rows:
    print(row)
