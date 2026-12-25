import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for j in range(data[0]):
        m, a, s, x, lo, hi = data[1 + 6 * j:7 + 6 * j]
        at, period, good = s, 0, []
        while True:
            if at == x:
                good.append(period)
            at = (at + a) % m
            period += 1
            if at == s:
                break
        count = 0
        for t in good:
            count += (hi - t) // period - (lo - 1 - t) // period
        print(count)


main()
