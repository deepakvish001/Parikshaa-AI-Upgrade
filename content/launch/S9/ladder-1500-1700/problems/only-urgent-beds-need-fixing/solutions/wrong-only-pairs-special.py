import sys


def min_swaps(n, to, urgent):
    hot = [0] * (n + 1)
    for bed in urgent:
        hot[bed] = 1
    seen = [False] * (n + 1)
    total = 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        bed, length, c = start, 0, 0
        while not seen[bed]:
            seen[bed] = True
            length += 1
            c += hot[bed]  # viz: walk
            bed = to[bed - 1]
        total += 1 if c and length == 2 else (c if length > 1 else 0)
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(min_swaps(n, d[2:2 + n], d[2 + n:2 + n + k]))


main()
