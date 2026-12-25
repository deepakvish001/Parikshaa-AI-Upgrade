import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    who = sorted({(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)}, reverse=True)
    mod = 998244353
    top = 10**6
    tree = [0] * (top + 1)
    total = 0
    for x, y in who:
        at = top + 1 - y
        while at <= top:
            tree[at] += 1
            at += at & -at
        at, d = top + 1 - y, 0
        while at:
            d += tree[at]
            at &= at - 1
        total += pow(d, mod - 2, mod)
    print(total % mod)


main()
