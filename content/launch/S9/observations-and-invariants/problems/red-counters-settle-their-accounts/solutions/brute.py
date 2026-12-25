import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    picks = 0
    moved = True
    while moved:
        moved = False
        for i in range(n):
            x = a[i]
            if x < 0:
                a[i] = -x
                if i > 0:
                    a[i - 1] += x
                if i + 1 < n:
                    a[i + 1] += x
                picks += 1
                moved = True
    print(picks, *a)


main()
