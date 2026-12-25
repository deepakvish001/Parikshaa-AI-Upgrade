import sys


def best_points(n, m, w, a, b):
    # Athlete i has w[i] points and accepts prize a[i] or b[i] (1..m). Return the best total.
    taken = [False] * (m + 1)
    total = 0
    for i in sorted(range(n), key=lambda i: -w[i]):
        for p in (a[i], b[i]):
            if not taken[p]:
                taken[p] = True
                total += w[i]
                break
    return total
    parent = list(range(m + 1))
    full = [False] * (m + 1)
    total = 0
    for i in sorted(range(n), key=lambda i: -w[i]):
        u, v = a[i], b[i]
        while parent[u] != u:
            parent[u] = parent[parent[u]]
            u = parent[u]
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        if u == v and not full[u]:
            full[u] = True
            total += w[i]  # viz: loop
        elif u != v and not (full[u] and full[v]):
            parent[u] = v
            full[v] = full[u] or full[v]
            total += w[i]  # viz: join
    return total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + 3 * n:3]]
    a = [int(v) for v in data[3:3 + 3 * n:3]]
    b = [int(v) for v in data[4:4 + 3 * n:3]]
    print(best_points(n, m, w, a, b))


main()
