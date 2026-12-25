import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, q = data[0], data[1]
    mod = 1000000007
    chance = []
    for i in range(n):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        chance.append(a * pow(b, mod - 2, mod) % mod)
    for j in range(q):
        l, r = data[2 + 2 * n + 2 * j], data[3 + 2 * n + 2 * j]
        if l == r:
            print(0)
            continue
        rows = []
        for i in range(r):
            row = [0] * (r + 1)
            row[i] += 1
            if i + 1 < r:
                row[i + 1] -= chance[i]
            row[max(i - 1, 0)] -= 1 - chance[i]
            row[r] = 1
            rows.append([v % mod for v in row])
        for c in range(r):
            pivot = next(k for k in range(c, r) if rows[k][c])
            rows[c], rows[pivot] = rows[pivot], rows[c]
            scale = pow(rows[c][c], mod - 2, mod)
            rows[c] = [v * scale % mod for v in rows[c]]
            for k in range(r):
                if k != c and rows[k][c]:
                    f = rows[k][c]
                    rows[k] = [(u - f * v) % mod for u, v in zip(rows[k], rows[c])]
        print(rows[l][r])


main()
