import sys


def count_walks(A, B, x1, y1, x2, y2, t):
    mod = 1000000007
    size = A + B
    fact = [1] * (size + 1)
    for i in range(1, size + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (size + 1)
    inv[size] = pow(fact[size], mod - 2, mod)
    for i in range(size, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def ways(dx, dy):
        return fact[dx + dy] * inv[dx] % mod * inv[dy] % mod

    entries = [(x1, y, ways(x1 - 1, y)) for y in range(y1, y2 + 1)]
    entries += [(x, y1, ways(x, y1 - 1)) for x in range(x1, x2 + 1)]
    total = 0
    met = 0
    for pos, (ex, ey, before) in enumerate(entries):
        if t == 0:
            met = (met + before * ways(A - ex, B - ey)) % mod
            continue
        found = 0
        u = ex + t - 1 - (y2 - ey)
        if ex <= u <= x2:
            found += ways(u - ex, y2 - ey) * ways(A - u, B - y2 - 1)
        v = ey + t - 1 - (x2 - ex)
        if ey <= v <= y2 and not (v == y2 and u == x2):
            found += ways(x2 - ex, v - ey) * ways(A - x2 - 1, B - v)
        total = (total + before * found) % mod  # viz: entry
    if t == 0:
        return (ways(A, B) - met) % mod
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_walks(*data))


main()
