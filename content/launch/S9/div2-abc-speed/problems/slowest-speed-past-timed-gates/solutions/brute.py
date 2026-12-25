import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    p = [int(x) for x in data[2 + n:]]
    top = max(d)
    for v in range(1, top + 1):
        t = 0
        for i in range(n):
            while t % p[i] != 0:
                t += 1
            left = d[i]
            while left > 0:
                left -= v
                t += 1
        if t <= limit:
            print(v)
            return
    print(-1)


main()
