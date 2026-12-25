import sys


def main():
    n, k, s = map(int, sys.stdin.read().split())
    sheet, last = [], 0
    for i in range(n):
        x = min(k, s - (n - i - 1))
        if x == last:
            x -= 1
        if x < 1:
            print(-1)
            return
        sheet.append(x)
        s -= x
        last = x
    print(" ".join(map(str, sheet)) if s == 0 else -1)


main()
