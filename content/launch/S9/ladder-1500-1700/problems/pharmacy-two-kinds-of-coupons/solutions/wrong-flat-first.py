import sys


def smallest_bill(p, k, m, f):
    order = sorted(p, reverse=True)
    return sum(p) - sum(min(x, f) for x in order[:k]) - sum(x // 2 for x in order[k:k + m])
    top = order[:k + m]
    saved = 0
    change = []
    for x in top:
        saved += min(x, f)
        change.append(x // 2 - min(x, f))  # viz: diff
    change.sort(reverse=True)
    least = max(0, len(top) - k)
    most = min(m, len(top))
    for i in range(most):
        if i < least or change[i] > 0:
            saved += change[i]
    return sum(p) - saved


def main():
    data = sys.stdin.read().split()
    n, k, m, f = map(int, data[:4])
    p = [int(x) for x in data[4:4 + n]]
    print(smallest_bill(p, k, m, f))


main()
