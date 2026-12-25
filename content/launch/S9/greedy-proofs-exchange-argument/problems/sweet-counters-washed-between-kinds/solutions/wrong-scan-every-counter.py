import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    orders = sorted((data[i], data[i + 1], data[i + 2]) for i in range(2, 3 * n + 2, 3))
    counters = []
    for s, e, g in orders:
        own, other = -1, -1
        for j, (end, kind) in enumerate(counters):
            if s >= end + c:
                other = j
            elif kind == g and s >= end and (own < 0 or end > counters[own][0]):
                own = j
        j = own if own >= 0 else other
        if j < 0:
            counters.append((e, g))
        else:
            counters[j] = (e, g)
    print(len(counters))


main()
