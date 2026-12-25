import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    arcs = []
    for j in range(m):
        u, v, w = data[2 + 3 * j:5 + 3 * j]
        arcs.append((u, v, w))
        arcs.append((v, u, w))
    pairs = [(a, b, max(w1, w2)) for a, x, w1 in arcs for y, b, w2 in arcs if x == y]
    inf = 10**18
    plain = [inf] * (n + 1)
    used = [inf] * (n + 1)
    plain[1] = 0
    for _ in range(2 * n + 2):
        for a, b, w in arcs:
            plain[b] = min(plain[b], plain[a] + w)
            used[b] = min(used[b], used[a] + w)
        for a, b, w in pairs:
            used[b] = min(used[b], plain[a] + w)
    best = min(plain[n], used[n])
    print(best if best < inf else -1)


main()
