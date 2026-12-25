import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    ranges = list(zip(data[2::2], data[3::2]))
    points = {1, T}
    for l, r in ranges:
        for p in (l - 1, l, r, r + 1):
            if 1 <= p <= T:
                points.add(p)
    best, when = n + 1, 0
    for second in sorted(points):
        inside = 0
        for l, r in ranges:
            if l <= second <= r:
                inside += 1
        if inside < best:
            best, when = inside, second
    print(when, best)


main()
