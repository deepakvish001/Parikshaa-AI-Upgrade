import sys


def standing_cones(flips, asks):
    points = []
    for l, r in sorted(flips):
        if points and l <= points[-1]:
            points[-1] = max(points[-1], r + 1)
        else:
            points += [l, r + 1]
    starts = points[0::2]
    total = [0]
    for i in range(len(starts)):
        total.append(total[-1] + points[2 * i + 1] - starts[i])  # viz: block
    answers = []
    for k in asks:
        lo, hi = 0, len(starts)
        while lo < hi:
            mid = (lo + hi) // 2
            if total[mid + 1] >= k:
                hi = mid
            else:
                lo = mid + 1
        answers.append(starts[lo] + k - total[lo] - 1 if lo < len(starts) else -1)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    flips = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    print(*standing_cones(flips, data[2 + 2 * n:]))


main()
