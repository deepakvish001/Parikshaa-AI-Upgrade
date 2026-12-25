import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, k, n = data[:4]
    bands = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(n)]
    xs = sorted({0, W} | {v for t, a, b in bands if t == 1 for v in (a, b)})
    ys = sorted({0, H} | {v for t, a, b in bands if t == 2 for v in (a, b)})
    area = 0
    for x0, x1 in zip(xs, xs[1:]):
        for y0, y1 in zip(ys, ys[1:]):
            coats = 0
            for t, a, b in bands:
                if t == 1 and a <= x0 and b >= x1:
                    coats += 1
                if t == 2 and a <= y0 and b >= y1:
                    coats += 1
            if coats >= k:
                area += (x1 - x0) * (y1 - y0)
    print(area)


main()
