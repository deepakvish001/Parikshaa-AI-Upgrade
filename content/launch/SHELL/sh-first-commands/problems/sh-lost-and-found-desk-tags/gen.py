import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["blue", "bottle", "bag", "red", "pen", "box", "(big)", "cap", "shoe,", "no.2", "tie-pin"]
odd = ["C\\notes", "a\\b", "\\n", "x\\", "\\\\"]
print(n)
for i in range(n):
    pool = odd if kind == "slash" else words + odd if kind == "mix" else words
    count = 1 if kind == "one" else rng.randint(1, 4)
    gap = "    " if kind == "gaps" else rng.choice([" ", " ", "  "])
    item = gap.join(rng.choice(pool) for _ in range(count))[:60].strip()
    print(rng.randint(1, 12), rng.choice("ABCD"), item)
