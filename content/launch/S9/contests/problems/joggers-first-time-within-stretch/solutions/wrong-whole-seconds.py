import sys


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    pos = [int(x) for x in data[2:2 * n + 2:2]]
    speed = [int(x) for x in data[3:2 * n + 3:2]]

    def spread(t):
        now = [p + v * t for p, v in zip(pos, speed)]
        return max(now) - min(now)

    def fits(t):
        now = [p + v * t for p, v in zip(pos, speed)]
        return max(now) - min(now) <= L + 1e-6

    low, high = 0, 4000000
    while low < high:
        mid = (low + high) // 2
        if spread(mid) <= L or spread(mid + 1) >= spread(mid):
            high = mid
        else:
            low = mid + 1
    print(low if fits(low) else -1)


main()
