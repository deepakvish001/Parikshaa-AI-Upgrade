import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    who = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    mod = 998244353
    total = 0
    for x, y in who:
        d = 0
        for a, b in who:
            if a >= x and b >= y:
                d += 1
        total += pow(d, mod - 2, mod)
    print(total % mod)


main()
