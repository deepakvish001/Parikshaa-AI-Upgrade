import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], int(A[2])
NAMES = ["Rao", "Iyer", "Khan", "Das", "Nair", "Sen", "Gill", "Paul", "Asha", "Ravi", "Meena", "Imran"]
def num(k):
    return "".join(rng.choice("0123456789") for _ in range(k))
def date():
    return num(2) + "-" + num(2) + "-" + num(4)
def note():
    return rng.choice(["fever", "review on " + date(), "Bed 4, Ward B", "Shah, Nita called", "", "x | y", "file 12-34"])
def good():
    return f"{rng.choice(NAMES)}, {rng.choice(NAMES)} | {date()} | {note()}".rstrip()
def near():
    a, b = rng.choice(NAMES), rng.choice(NAMES)
    return rng.choice([
        f"Dr {a}, {b} | {date()} | seen",
        f"Note: {a}, {b} | {date()} |",
        f"{a}, {b} | {num(1)}-{num(2)}-{num(4)} | short day",
        f"{a}, {b} | ab-cd-efgh | unknown",
        f"{a}, {b} | {num(4)}-{num(2)}-{num(2)} | already new",
        f"{a},{b} | {date()} |",
        f"{a}, {b} | {date()}",
        f"{a}, {b} - {date()} |",
        f"{a} {b} | {date()} | done",
        f"{a}2, {b} | {date()} |",
        date(),
    ])
for i in range(size):
    if kind == "good":
        print(good())
    elif kind == "near":
        print(near())
    else:
        print(good() if rng.random() < 0.55 else near())
