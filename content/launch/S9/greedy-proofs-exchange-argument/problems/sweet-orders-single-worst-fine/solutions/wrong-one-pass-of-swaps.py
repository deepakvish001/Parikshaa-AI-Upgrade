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
    order = sorted(range(len(t)), key=lambda i: d[i])
    now = 0
    for k in range(len(order) - 1):
        a, b = order[k], order[k + 1]
        first = max(w[a] * (now + t[a] - d[a]), w[b] * (now + t[a] + t[b] - d[b]))
        second = max(w[b] * (now + t[b] - d[b]), w[a] * (now + t[a] + t[b] - d[a]))
        if second < first:
            order[k], order[k + 1] = b, a
        now += t[order[k]]
    now, worst = 0, 0
    for i in order:
        now += t[i]
        worst = max(worst, w[i] * (now - d[i]))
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
