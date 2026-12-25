import sys


def min_speed(H, d, p):
    # Return the smallest whole speed that finishes by minute H, or -1.
    low, high = 1, 10**9 + 1
    while low < high:
        v = (low + high) // 2
        t = 0
        for length, gap in zip(d, p):
            t = (t + gap - 1) // gap * gap + (length + v - 1) // v
            if t > H:
                break
        if t <= H:  # viz: check
            high = v
        else:
            low = v + 1
    return low if low <= 10**9 else -1


def main():
    data = sys.stdin.read().split()
    n, H = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    p = [int(x) for x in data[2 + n:]]
    print(min_speed(H, d, p))


main()
