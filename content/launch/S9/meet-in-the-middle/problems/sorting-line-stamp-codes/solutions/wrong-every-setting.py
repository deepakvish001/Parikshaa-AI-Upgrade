import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, t = data[0], data[1], data[2]
    a = data[3:3 + n]
    b = data[3 + n:]

    def walk(i, x):
        if i == n:
            return 1 if x == t else 0
        return walk(i + 1, (x + a[i]) % (1 << 30)) + walk(i + 1, x ^ b[i])

    print(walk(0, s))


main()
