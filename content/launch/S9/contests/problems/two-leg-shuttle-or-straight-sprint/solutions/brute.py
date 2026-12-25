import sys


def main():
    data = sys.stdin.read().split()
    decimal.getcontext().prec = 60
    for t in range(int(data[0])):
        a, b, c = (decimal.Decimal(x) for x in data[1 + 3 * t:4 + 3 * t])
        gap = a.sqrt() + b.sqrt() - c.sqrt()
        if abs(gap) < decimal.Decimal("1e-40"):
            print("SAME")
        else:
            print("TWO" if gap > 0 else "ONE")


import decimal
main()
