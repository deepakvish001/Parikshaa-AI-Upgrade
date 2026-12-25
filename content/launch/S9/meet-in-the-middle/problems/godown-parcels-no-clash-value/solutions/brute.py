import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    v = data[2:2 + n]
    bad = [0] * n
    for k in range(m):
        p, q = data[2 + n + 2 * k] - 1, data[3 + n + 2 * k] - 1
        bad[p] |= 1 << q
        bad[q] |= 1 << p
    best = [0, 0]

    def walk(i, chosen, value):
        if i == n:
            if value > best[0]:
                best[0], best[1] = value, 1
            elif value == best[0]:
                best[1] += 1
            return
        walk(i + 1, chosen, value)
        if not bad[i] & chosen:
            walk(i + 1, chosen | (1 << i), value + v[i])

    walk(0, 0, 0)
    print(best[0], best[1])


main()
