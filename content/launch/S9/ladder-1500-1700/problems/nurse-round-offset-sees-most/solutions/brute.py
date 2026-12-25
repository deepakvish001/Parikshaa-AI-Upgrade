import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, P = data[0], data[1]
    items = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    scores = []
    for x in range(P):
        met = 0
        for l, r in items:
            t = x
            while t < l:
                t += P
            met += t <= r
        scores.append(met)
    best = max(scores)
    print(best, scores.count(best))


main()
