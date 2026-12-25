import sys
from bisect import bisect_left


# every set of the items as one number: weight * 64 + how many items, in sorted order
def sorted_keys(items):
    keys = [0]
    for x in items:
        keys += [k + x * 64 + 1 for k in keys]
        keys.sort()
    return keys


def fewest_parcels(n, w, t):
    left = sorted_keys(w[:n // 2])
    right = sorted_keys(w[n // 2:])
    best = -1
    for key in right:
        need = (t - key // 64) * 64
        i = bisect_left(left, need)  # viz: look
        if i < len(left) and left[i] - need < 64:
            used = left[i] - need + key % 64
            if best < 0 or used < best:
                best = used
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    print(fewest_parcels(n, data[2:], t))


main()
