import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    p = [int(x) - 1 for x in data[2:n + 2]]
    out = []
    for k in map(int, data[n + 2:]):
        shelf = list(range(n))
        for night in range(k):
            moved = [0] * n
            for u in range(n):
                moved[p[u]] = shelf[u]
            shelf = moved
        swaps = 0
        for u in range(n):
            while shelf[u] != u:
                v = shelf[u]
                shelf[u], shelf[v] = shelf[v], shelf[u]
                swaps += 1
        out.append(swaps)
    print(*out)


main()
