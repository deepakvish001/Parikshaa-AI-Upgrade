import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    h, a = d[1], d[2:]
    options = []
    for s in range(1, max(a) + 1):
        cost = 0
        for x in a:
            cost += (x + s - 1) // s * (s + h)
        options.append((cost, s))
    cost, s = min(options)
    print(s, cost)


main()
