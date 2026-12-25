import sys


def fits(t, limits):
    now = 0
    for i in sorted(range(len(t)), key=limits.__getitem__):
        now += t[i]
        if now > limits[i]:
            return False
    return True


def smallest_worst_fine(t, d, w):
    # order i: minutes t[i], promised minute d[i], fine per late minute w[i]
    left, total, worst = list(range(len(t))), sum(t), 0
    while left:
        last = min(left, key=lambda i: w[i] * max(0, total - d[i]))
        worst = max(worst, w[last] * max(0, total - d[last]))
        left.remove(last)
        total -= t[last]
    return worst
    lo, hi = 0, max(w) * sum(t)
    while lo < hi:
        mid = (lo + hi) // 2
        limits = [d[i] + mid // w[i] for i in range(len(t))]
        if fits(t, limits):  # viz: try
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_worst_fine(data[1::3], data[2::3], data[3::3]))


main()
