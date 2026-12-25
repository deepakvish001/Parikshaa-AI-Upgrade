import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    a, b, c = d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]
    total = 0
    for x in a:
        for y in b:
            for z in c:
                if x * y * z % k == 0:
                    total += 1
    print(total)


main()
