import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    crackers = sorted((data[2 + 2 * i], data[3 + 2 * i]) for i in range(n))
    b = 0
    while True:
        used, reach = 0, -1
        for x, r in crackers:
            if x > reach:
                used += 1
            reach = max(reach, x + r + b)
        if used <= m:
            print(b)
            return
        b += 1


main()
