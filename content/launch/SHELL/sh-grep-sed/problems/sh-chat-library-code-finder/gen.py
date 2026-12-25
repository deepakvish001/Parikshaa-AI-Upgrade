import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
caps = "ABQXZ"
talk = ["sir", "please", "return", "my", "book", "today", "ok", "ROOM", "42", "AB", "123", "class"]


def code():
    return rng.choice(caps) + rng.choice(caps) + "".join(rng.choice("0123456789") for _ in range(3))


def token():
    r = rng.random()
    c = code()
    if kind == "none":
        r = 0.4 + r * 0.6
    if r < 0.2:
        return c
    if r < 0.4:
        return rng.choice(["(" + c + ")", c + ".", c + ",", "#" + c, c + "-" + code(), "no:" + c])
    if r < 0.7:
        return rng.choice([rng.choice(caps) + c, c + "7", c.lower(), c + "_x", "x" + c, c[1:], c[:4], c + rng.choice(caps)])
    return rng.choice(talk)


for _ in range(n):
    if kind == "dense":
        print(" ".join(code() for _ in range(rng.randint(1, 8))))
    else:
        print(" ".join(token() for _ in range(rng.randint(1, 7))))
