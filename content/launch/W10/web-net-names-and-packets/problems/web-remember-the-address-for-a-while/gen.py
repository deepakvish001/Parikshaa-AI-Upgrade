import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
names = ["platform.example", "parcel.example", "canteen.example", "a", "tickets.example", "wait-room.example"]
names = (names + ["n%d.example" % i for i in range(m)])[:m]
top = 1000000000


def ttl():
    if kind == "zero":
        return rng.choice([0, 0, 1, 2])
    if kind == "huge":
        return rng.choice([2147483647, 2147483000, 1147483648, 1147483647, 2000000000])
    if kind == "far":
        return rng.randint(1, min(2147483647, 3 * top // max(1, n) * m))
    return rng.choice([0, 1, 2, 3, 5, 8, 10, 20])


now = top - 5 * n if kind == "huge" else rng.randint(0, 5)
known = []
ttls = {}
waiting = list(names)
rows = []
for i in range(n):
    if kind == "still":
        step = 0
    elif kind == "zero":
        step = rng.randint(0, 1)
    elif kind == "far":
        step = rng.randint(0, 2 * top // n - 5)
    else:
        step = rng.choice([0, 1, 1, 2, 3, 5])
    if kind == "edge" and known and ttls[known[-1]] and rng.random() < 0.6:
        step = ttls[known[-1]] - rng.randint(0, 1)
    now = min(top, now + step)
    if not known or (waiting and rng.random() < 0.3) or rng.random() < (0.1 if kind == "calm" else 0.25):
        if waiting:
            name = waiting.pop(0)
            known.append(name)
        else:
            name = rng.choice(names)
        ttls[name] = ttl()
        rows.append("SET %d %s 198.51.100.%d %d" % (now, name, rng.randint(1, 254), ttls[name]))
    else:
        rows.append("ASK %d %s" % (now, known[-1] if kind == "edge" and rng.random() < 0.8 else rng.choice(known)))
print(len(rows))
print("\n".join(rows))
