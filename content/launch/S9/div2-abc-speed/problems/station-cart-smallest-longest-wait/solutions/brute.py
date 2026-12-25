import sys


def main():
    data = sys.stdin.read().split()
    n, c, d = int(data[0]), int(data[1]), int(data[2])
    t = [int(x) for x in data[3:]]
    best = None
    for mask in range(1 << (n - 1)):
        free, worst, start, ok = 0, 0, 0, True
        for j in range(n):
            if j == n - 1 or mask >> j & 1:
                if j - start + 1 > c:
                    ok = False
                    break
                leave = max(free, t[j])
                worst = max(worst, leave - t[start])
                free = leave + d
                start = j + 1
        if ok and (best is None or worst < best):
            best = worst
    print(best)


main()
