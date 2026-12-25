import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, t = data[0], data[1]
    options = []
    for i in range(m):
        leave, p, r = data[2 + 3 * i: 5 + 3 * i]
        while leave < t:
            leave += p
        options.append((leave + r, i + 1))
    arrive, number = min(options)
    print(arrive, number)


main()
