import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    size = [0] + data[1:n + 1]
    kids = [[] for _ in range(n + 1)]
    for i, p in enumerate(data[n + 1:], 2):
        kids[p].append(i)

    def peak(v):
        child = [(peak(c), size[c]) for c in kids[v]]
        best = None
        for order in itertools.permutations(child):
            held = top = 0
            for high, left in order:
                top = max(top, held + high)
                held += left
            top = max(top, held + size[v])
            if best is None or top < best:
                best = top
        return best

    print(peak(1))


main()
