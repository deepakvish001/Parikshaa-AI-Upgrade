import sys


def fewest_turns(n, p):
    # p[i] is the home of the parcel on shelf i, 1-indexed. Return the turns or -1.
    seen = [False] * (n + 1)
    odd = 0
    even = 0
    for start in range(1, n + 1):
        length = 1
        low = start
        at = p[start]
        while at != start:
            length += 1
            low = min(low, at)
            at = p[at]
        if low != start:
            continue
        if length % 2:
            odd += 1
        else:
            even += 1
    if even % 2:
        return -1
    return (n - odd) // 2


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(fewest_turns(n, [0] + d[1:n + 1]))


main()
