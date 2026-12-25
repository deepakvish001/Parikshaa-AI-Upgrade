import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
alpha = {"all": "0123456789", "fives": "05", "three": "03569", "none": "1234", "zeros": "0", "ends": "1250", "fivelot": "555550123"}[kind]
s = "".join(rng.choice(alpha) for _ in range(n))
print(s)
