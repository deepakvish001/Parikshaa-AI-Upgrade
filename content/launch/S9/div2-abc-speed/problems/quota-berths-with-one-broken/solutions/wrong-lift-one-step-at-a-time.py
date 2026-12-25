import sys


def pick_berths(n, k, s, b):
    # Return a list of k berth numbers, or None.
    low, high = b - 1, n - b
    for t in range(max(0, k - low), min(k, high) + 1):
        a = k - t
        least = a * (a + 1) // 2 + t * b + t * (t + 1) // 2
        most = a * (b - 1) - a * (a - 1) // 2 + t * n - t * (t - 1) // 2
        if least <= s <= most:  # viz: count
            extra = s - least
            chosen = []
            for start, size, room in ((b, t, high - t), (0, a, low - a)):
                block = []
                for j in range(size, 0, -1):
                    lift = 0
                    while lift < room and extra > 0:
                        lift += 1
                        extra -= 1
                    block.append(start + j + lift)  # viz: lift
                chosen += block[::-1]
            return sorted(chosen)
    return None


def main():
    n, k, s, b = map(int, sys.stdin.read().split())
    chosen = pick_berths(n, k, s, b)
    if chosen is None:
        print(-1)
    else:
        print(*chosen)


main()
