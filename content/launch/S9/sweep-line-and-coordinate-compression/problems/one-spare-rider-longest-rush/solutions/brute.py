import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, d = data[:3]
    shifts = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    top = max(r for _, r in shifts)
    low = -d - 2
    size = top + 2 * d + 4
    base = [0] * size
    for l, r in shifts:
        for t in range(l, r):
            base[t - low] += 1
    best = 0
    for start in range(low, top + 2):
        run = 0
        for at in range(size):
            t = at + low
            here = base[at] + (1 if start <= t < start + d else 0)
            run = run + 1 if here >= k else 0
            best = max(best, run)
    print(best)


main()
