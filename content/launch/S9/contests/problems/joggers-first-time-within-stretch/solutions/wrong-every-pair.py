import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    runners = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    low, high = Fraction(0), None
    for i in range(n):
        for j in range(i):
            gap = runners[i][0] - runners[j][0]
            rate = runners[i][1] - runners[j][1]
            if rate == 0:
                if abs(gap) > L:
                    print(-1)
                    return
                continue
            first = Fraction(-L - gap, rate)
            last = Fraction(L - gap, rate)
            if first > last:
                first, last = last, first
            low = max(low, first)
            high = last if high is None else min(high, last)
            if high < low:
                print(-1)
                return
    print(float(low))


main()
