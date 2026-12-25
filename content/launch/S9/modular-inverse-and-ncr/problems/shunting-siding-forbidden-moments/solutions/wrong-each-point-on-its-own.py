import sys


def count_shunts(n, k, red):
    # red is a list of pairs (i, j). Return the count modulo 1000000007.
    mod = 1000000007
    size = 2 * n + 1
    fact = [1] * (size + 1)
    for i in range(1, size + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (size + 1)
    inv[size] = pow(fact[size], mod - 2, mod)
    for i in range(size, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    points = sorted(red)
    if (n, n) in points:
        return 0
    points.append((n, n))
    done = []
    first = 0
    for i, j in points:
        m = i + j
        first = fact[m] * (inv[i] * inv[j] - (inv[i + 1] * inv[j - 1] if j else 0)) % mod
        for a, b, h, ways in done:
            if b <= j:
                di = i - a
                dj = j - b
                other = di + h
                path = inv[di] * inv[dj]
                if dj > h:
                    path -= inv[other + 1] * inv[dj - h - 1]
                first -= ways * (fact[di + dj] * path % mod)
        first %= mod
        done.append((i, j, i - j, first))  # viz: point

    def walks(a, b, c, d):
        di, dj, h = c - a, d - b, a - b
        path = inv[di] * inv[dj]
        if dj > h:
            path -= inv[di + h + 1] * inv[dj - h - 1]
        return fact[di + dj] * path % mod

    left = walks(0, 0, n, n)
    for a, b in points[:-1]:
        left -= walks(0, 0, a, b) * walks(a, b, n, n)
    return left % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    red = [(data[2 + 2 * t], data[3 + 2 * t]) for t in range(k)]
    print(count_shunts(n, k, red))


main()
