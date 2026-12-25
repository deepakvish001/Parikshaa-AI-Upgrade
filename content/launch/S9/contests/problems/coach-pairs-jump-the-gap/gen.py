import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def word(n, p):
    return "".join("0" if rng.random() < p else "1" for _ in range(n))


def shake(w, times):
    w = list(w)
    for _ in range(times):
        i = rng.randrange(max(1, len(w) - 2))
        part = "".join(w[i:i + 3])
        if part in ("110", "011"):
            w[i:i + 3] = list(part[::-1])
    return "".join(w)


if kind == "small":
    m = rng.randint(1, 7)
    n = m + rng.randint(0, 14)
    p = rng.choice([0.1, 0.3, 0.5, 0.7])
    s = word(n, p)
    r = rng.random()
    if r < 0.7:
        at = rng.randint(0, n - m)
        t = shake(s[at:at + m], 30)
    else:
        t = word(m, p)
else:
    n = 200000
    m = A[2]
    if kind == "rand":
        s = word(n, 0.5)
        t = shake(s[777:777 + m], 3 * m)
    elif kind == "ones":
        s = "1" * n
        t = "1" * m
    elif kind == "zeros":
        s = "0" * n
        t = "0" * m
    elif kind == "period":
        s = ("110" * n)[:n]
        t = shake(s[:m], m)
    elif kind == "evens":
        s = ("0" + "11") * (n // 3) + "1" * (n % 3)
        t = shake(s[1:1 + m], m)
    elif kind == "sparse":
        s = word(n, 3 / n)
        t = "1" * (m // 2) + "0" + "1" * (m - m // 2 - 1)
    elif kind == "miss":
        s = "0" * n
        t = "0" * (m - 1) + "1"
    else:
        s = word(n, 0.05)
        t = shake(s[500:500 + m], m)
print(s)
print(t)
