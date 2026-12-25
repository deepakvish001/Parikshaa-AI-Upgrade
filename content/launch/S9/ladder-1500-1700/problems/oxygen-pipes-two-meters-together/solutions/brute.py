import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) - 1 for x in data[2 + 2 * n:]]
    pipes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    label = list(range(n))
    for _ in range(n):
        for u, v in pipes:
            label[u] = label[v] = min(label[u], label[v])
    stuck = 0
    for g in set(label):
        wards = [i for i in range(n) if label[i] == g]
        inside = [(u, v) for u, v in pipes if label[u] == g]
        d = {i: b[i] - a[i] for i in wards}
        ok = sum(d.values()) % 2 == 0
        for colours in product((1, -1), repeat=len(wards)):
            c = dict(zip(wards, colours))
            if all(c[u] != c[v] for u, v in inside):
                ok = sum(c[i] * d[i] for i in wards) == 0
                break
        stuck += not ok
    print(stuck)


main()
