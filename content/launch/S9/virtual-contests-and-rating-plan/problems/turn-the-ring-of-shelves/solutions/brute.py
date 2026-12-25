import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) - 1 for x in data[1:n + 1]]
    best = None
    for s in range(n):
        total = 0
        for i in range(n):
            at = (i + s) % n
            total += min((at - d[i]) % n, (d[i] - at) % n)
        if best is None or total < best[0]:
            best = (total, s)
    print(*best)


main()
