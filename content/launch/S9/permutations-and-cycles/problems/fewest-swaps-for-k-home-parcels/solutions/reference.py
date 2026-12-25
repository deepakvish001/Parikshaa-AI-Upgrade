import sys


def min_swaps(n, k, p):
    # p[i] is the right shelf of the parcel on shelf i, for i = 1..n.
    done = [False] * (n + 1)
    rings = [0] * (n + 1)
    for start in range(1, n + 1):
        if done[start]:
            continue
        at, length = start, 0
        while not done[at]:
            done[at] = True
            at = p[at]
            length += 1  # viz: walk
        rings[length] += 1
    need, swaps = k - rings[1], 0
    for length in range(2, n + 1):
        for _ in range(rings[length]):
            if need <= 0:
                return swaps
            swaps += length - 1 if need >= length else need  # viz: take
            need -= length
    return swaps


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [0] + [int(x) for x in data[2:]]
    print(min_swaps(n, k, p))


main()
