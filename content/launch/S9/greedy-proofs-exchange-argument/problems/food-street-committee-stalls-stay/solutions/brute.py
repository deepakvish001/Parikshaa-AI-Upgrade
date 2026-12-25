import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    jobs = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    best = -1
    for mask in range(1 << n):
        kept = []
        for i, (s, e, c) in enumerate(jobs):
            if mask >> i & 1:
                kept.append((s, e))
            elif c:
                break
        else:
            if all(sum(a <= s < b for a, b in kept) <= k for s, _ in kept):
                refused = n - len(kept)
                if best < 0 or refused < best:
                    best = refused
    print(best)


main()
