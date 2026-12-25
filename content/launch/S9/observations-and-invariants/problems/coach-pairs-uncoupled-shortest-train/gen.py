import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(k, letters="abc"):
    return "".join(rng.choice(letters) for _ in range(k))
if kind == "random":
    s = word(n)
elif kind == "nest":
    h = word(max(1, n // 2))
    s = h + h[::-1]
elif kind == "deep":
    h = "".join(("a" if i % 2 == 0 else "c") + "b" for i in range(n // 4))
    s = h + h[::-1] or "b"
elif kind == "near":
    h = word(max(1, n // 2))
    t = list(h + h[::-1])
    t[rng.randrange(len(t))] = rng.choice("abc")
    s = "".join(t)
elif kind == "ac":
    s = word(n, "ac")
elif kind == "heavy":
    s = "".join(rng.choice("aaacccb") for _ in range(n))
elif kind == "bs":
    s = "b" * n
else:
    s = ("cabab" * n)[:n]
print(s)
