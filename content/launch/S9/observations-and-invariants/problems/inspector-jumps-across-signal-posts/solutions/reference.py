import sys


def can_stop(p, x, targets):
    # Return a string with 'Y' or 'N' for every target.
    g = 0
    for post in p:
        g = gcd(g, post - p[0])
    g *= 2
    other = 2 * p[0] - x
    out = []
    for y in targets:
        if g:
            ok = (y - x) % g == 0 or (y - other) % g == 0
        else:
            ok = y == x or y == other
        out.append("Y" if ok else "N")  # viz: ask
    return "".join(out)


def gcd(a, b):
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x = data[0], data[2]
    print(can_stop(data[3:3 + n], x, data[3 + n:]))


main()
