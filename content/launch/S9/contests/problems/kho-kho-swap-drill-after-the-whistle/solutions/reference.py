import sys


def drill_spot(n, p, t):
    # Return (place after t seconds, seconds stood still).
    start = p - 1 if p % 2 == 1 else 2 * n - p
    end = start + t
    step = end % (2 * n)
    place = step + 1 if step < n else 2 * n - step  # viz: jump
    still = end // n - start // n
    return place, still


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    for k in range(q):
        print(*drill_spot(n, data[2 + 2 * k], data[3 + 2 * k]))


main()
