import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    win = [False] * (n + 1)
    first = -1
    for i in range(n, 0, -1):
        lo, hi = int(data[2 * i - 1]), int(data[2 * i])
        good = []
        for j in range(i + lo, min(n, i + hi) + 1):
            if not win[j]:
                good.append(j)
        win[i] = len(good) > 0
        if i == 1 and good:
            first = min(good)
    print(sum(win), first)


main()
