import sys


def main():
    data = sys.stdin.read().split()
    n, k, m, f = map(int, data[:4])
    p = [int(x) for x in data[4:4 + n]]
    best = {(0, 0): 0}
    for x in p:
        nxt = dict(best)
        for (i, j), v in best.items():
            if i < k:
                key = (i + 1, j)
                nxt[key] = max(nxt.get(key, 0), v + min(x, f))
            if j < m:
                key = (i, j + 1)
                nxt[key] = max(nxt.get(key, 0), v + x // 2)
        best = nxt
    print(sum(p) - max(best.values()))


main()
