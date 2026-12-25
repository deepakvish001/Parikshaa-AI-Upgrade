import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    mats = [data[i:i + 4] for i in range(1, len(data), 4)]
    xs = sorted({v for m in mats for v in (m[0], m[2])})
    ys = sorted({v for m in mats for v in (m[1], m[3])})
    best = area = 0
    for c, d in zip(ys, ys[1:]):
        for a, b in zip(xs, xs[1:]):
            thick = 0
            for x1, y1, x2, y2 in mats:
                if x1 <= a and b <= x2 and y1 <= c and d <= y2:
                    thick += 1
            if thick > best:
                best, area = thick, 0
            if thick == best:
                area += (b - a) * (d - c)
    print(best, area)


main()
