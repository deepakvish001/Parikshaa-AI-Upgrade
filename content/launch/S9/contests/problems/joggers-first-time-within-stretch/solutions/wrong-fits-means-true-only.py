import sys


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    pos = [int(x) for x in data[2:2 * n + 2:2]]
    speed = [int(x) for x in data[3:2 * n + 3:2]]

    def fits(t):
        now = [p + v * t for p, v in zip(pos, speed)]
        return max(now) - min(now) <= L + 1e-6

    low, high = 0.0, 4e6
    if fits(0.0):
        high = 0.0
    for _ in range(55):
        mid = (low + high) / 2
        if fits(mid):
            high = mid
        else:
            low = mid
    print("%.9f" % high if fits(high) else -1)


main()
