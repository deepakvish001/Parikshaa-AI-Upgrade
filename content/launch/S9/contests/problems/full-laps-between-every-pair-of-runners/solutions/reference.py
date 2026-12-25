import sys


def total_laps(n, L, d):
    d = sorted(d)
    order = sorted(set(x % L for x in d))
    rank = {v: i + 1 for i, v in enumerate(order)}
    size = len(order)
    tree = [0] * (size + 1)
    total = 0
    laps_before = 0
    for seen, x in enumerate(d):
        laps, rest = x // L, x % L
        k = rank[rest]
        smaller_or_equal = 0
        i = k
        while i > 0:
            smaller_or_equal += tree[i]
            i &= i - 1
        total += seen * laps - laps_before - (seen - smaller_or_equal)  # viz: add
        laps_before += laps
        while k <= size:
            tree[k] += 1
            k += k & -k
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_laps(data[0], data[1], data[2:]))


main()
