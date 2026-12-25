import sys


def thickest(mats):
    # mats is a list of (x1, y1, x2, y2). Return (thickness, area).
    xs = sorted({v for m in mats for v in (m[0], m[2])})
    ys = sorted({v for m in mats for v in (m[1], m[3])})
    xi = {v: i for i, v in enumerate(xs)}
    yi = {v: i for i, v in enumerate(ys)}
    diff = [[0] * len(xs) for _ in ys]
    for x1, y1, x2, y2 in mats:
        a, b, c, d = xi[x1], xi[x2], yi[y1], yi[y2]
        diff[c][a] += 1
        diff[c][b] -= 1
        diff[d][a] -= 1
        diff[d][b] += 1  # viz: mark
    row = [0] * len(xs)
    best = area = 0
    for j in range(len(ys) - 1):
        row = [p + q for p, q in zip(row, itertools.accumulate(diff[j]))]  # viz: row
        for i in range(len(xs) - 1):
            thick = row[i]
            if thick >= best:
                size = (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j])
                if thick > best:
                    best, area = thick, size
                else:
                    area += size
    return best, area


def main():
    data = list(map(int, sys.stdin.read().split()))
    mats = [tuple(data[i:i + 4]) for i in range(1, len(data), 4)]
    print(*thickest(mats))


import itertools

main()
