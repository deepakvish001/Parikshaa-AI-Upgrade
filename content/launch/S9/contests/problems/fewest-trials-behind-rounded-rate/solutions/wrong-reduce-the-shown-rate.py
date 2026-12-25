import sys


def simplest(a, b, c, d, low_in, high_in):
    t = a // b + (0 if low_in and a % b == 0 else 1)
    if t * d < c or (high_in and t * d == c):
        return t, 1
    whole = t - 1
    x, y = simplest(d, c - whole * d, b, a - whole * b, high_in, low_in)  # viz: turn
    return whole * x + y, x


def fewest_trials(k, p):
    # Return (n, m).
    if p == 0:
        return 1, 0
    import math
    g = math.gcd(p, 10 ** k)
    return 10 ** k // g, p // g
    whole = 2 * 10 ** k
    m, n = simplest(2 * p - 1, whole, 2 * p + 1, whole, True, False)
    return n, m


def main():
    data = sys.stdin.read().split()
    for t in range(int(data[0])):
        print(*fewest_trials(int(data[1 + 2 * t]), int(data[2 + 2 * t])))


main()
