import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind in ("primes", "primesbad"):
    sizes, q = [], 2
    while sum(sizes) + q <= n:
        if all(q % d for d in range(2, int(q**0.5) + 1)):
            sizes.append(q)
        q += 1
    sizes += [1] * (n - sum(sizes))
elif kind in ("powers", "powersbad"):
    sizes, pool = [], [256, 243, 125, 343, 121, 169, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59]
    for q in pool:
        if sum(sizes) + q <= n:
            sizes.append(q)
    sizes += [1] * (n - sum(sizes))
elif kind == "one":
    sizes = [n]
elif kind == "two":
    sizes = [2] * (n // 2) + [1] * (n % 2)
elif kind == "even":
    sizes, left = [], n
    while left:
        q = min(left, rng.choice([2, 4, 4, 6, 8]))
        sizes.append(q)
        left -= q
else:
    sizes, left = [], n
    while left:
        q = min(left, rng.randint(1, max(2, min(left, 6 if n < 30 else 120))))
        sizes.append(q)
        left -= q
order = perm(n)
p, s, t = [0] * n, [""] * n, [""] * n
total = 1
for q in sizes:
    total *= q
k = rng.randrange(total)
at = 0
for number, q in enumerate(sizes):
    loop = [x - 1 for x in order[at:at + q]]
    at += q
    for j in range(q):
        p[loop[j]] = loop[(j + 1) % q] + 1
    if kind.startswith("primes") or kind.startswith("powers"):
        word = ["a"] * (q - 1) + ["b"]
    elif rng.random() < 0.5:
        block = rng.choice([d for d in range(1, q + 1) if q % d == 0])
        base = [rng.choice("ab") for _ in range(block)]
        word = base * (q // block)
    else:
        word = [rng.choice("abc") for _ in range(q)]
    shift = k
    if kind == "mixed" or (kind in ("primesbad", "powersbad") and number == len(sizes) - 1):
        shift = rng.randrange(q)
    for j in range(q):
        s[loop[j]] = word[j]
        t[loop[(j + shift) % q]] = word[j]
if kind == "broken":
    i = rng.randrange(n)
    t[i] = "d"
if kind == "same":
    t = list(s)
print(n)
print(*p)
print("".join(s))
print("".join(t))
