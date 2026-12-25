import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    at = 2 + n
    mod = 1000000007
    for _ in range(q):
        l, r = int(data[at]), int(data[at + 1])
        at += 2
        same = seen = pairs = 0
        for x in c[l - 1:r]:
            same += x * (x - 1) // 2
            pairs += x * seen
            pairs += x * (x - 1) // 2
            seen += x
        if seen < 2:
            print(-1)
        else:
            print(same * pow(pairs, mod - 2, mod) % mod)


main()
