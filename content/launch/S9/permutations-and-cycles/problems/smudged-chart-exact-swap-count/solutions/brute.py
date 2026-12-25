import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:n + 2]]
    ms = [int(x) for x in data[n + 2:]]
    missing = [v for v in range(1, n + 1) if v not in p]
    needs = set()
    for order in permutations(missing):
        it = iter(order)
        full = [x - 1 if x else next(it) - 1 for x in p]
        swaps = 0
        for u in range(n):
            while full[u] != u:
                v = full[u]
                full[u], full[v] = full[v], full[u]
                swaps += 1
        needs.add(swaps)
    print(*[int(any(m >= s and (m - s) % 2 == 0 for s in needs)) for m in ms])


main()
