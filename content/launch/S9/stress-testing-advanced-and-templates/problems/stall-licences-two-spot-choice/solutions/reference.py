import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def best_fees(n, vendors):
    # vendors is a list of (u, v, f). Return the largest total fee.
    parent = list(range(n + 1))
    cycle = [False] * (n + 1)
    total = 0
    for u, v, f in sorted(vendors, key=lambda row: -row[2]):
        a, b = find(parent, u), find(parent, v)
        if a == b:
            if not cycle[a]:  # viz: same
                cycle[a] = True
                total += f
        elif not (cycle[a] and cycle[b]):  # viz: join
            parent[a] = b
            cycle[b] = cycle[a] or cycle[b]
            total += f
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(best_fees(n, [data[2 + 3 * j: 5 + 3 * j] for j in range(m)]))


main()
