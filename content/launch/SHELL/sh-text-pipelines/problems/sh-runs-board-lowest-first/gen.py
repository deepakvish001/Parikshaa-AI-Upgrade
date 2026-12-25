import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = set()
while len(names) < n:
    names.add("".join(rng.choice("abcde" if n < 50 else "abcdefghij") for _ in range(rng.randint(1, 8))))
names = list(names)
rng.shuffle(names)
print(n)
for name in names:
    if kind == "equal":
        r = 7
    elif kind == "digits":
        r = rng.choice([1, 2, 9, 10, 11, 20, 90, 100, 101, 1000])
    elif kind == "big":
        r = rng.randint(0, 100000)
    else:
        r = rng.randint(0, 15)
    print(f"{name},{r}")
