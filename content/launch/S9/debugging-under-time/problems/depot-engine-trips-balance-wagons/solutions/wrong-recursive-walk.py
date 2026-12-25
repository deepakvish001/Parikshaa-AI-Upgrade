import sys


def loaded_km(n, k, extra, tracks):
    # tracks is a list of (u, v, w) with yards from 1. Return the smallest loaded kilometres.
    near = [[] for _ in range(n + 1)]
    for u, v, w in tracks:
        near[u].append((v, w))
        near[v].append((u, w))
    up = [0] * (n + 1)
    cost = [0] * (n + 1)
    order = []

    def walk(x):
        order.append(x)
        for y, w in near[x]:
            if y != up[x]:
                up[y], cost[y] = x, w
                walk(y)

    walk(1)
    side = [0] + extra
    total = 0
    for x in reversed(order[1:]):
        trips = (abs(side[x]) + k - 1) // k
        total += trips * cost[x]  # viz: track
        side[up[x]] += side[x]
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    extra = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:]]
    tracks = [tuple(rest[3 * i:3 * i + 3]) for i in range(n - 1)]
    print(loaded_km(n, k, extra, tracks))


main()
