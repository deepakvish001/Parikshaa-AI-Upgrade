import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = sorted((data[i + 1], data[i], data[i + 2], data[i + 3]) for i in range(1, 4 * data[0] + 1, 4))
    busy = [0, 0]
    bill = 0
    for d, t, x, y in rows:
        order = [0, 1] if x <= y else [1, 0]
        for side in order:
            if busy[side] + t <= d:
                busy[side] += t
                bill += (x, y)[side]
                break
        else:
            print(-1)
            return
    print(bill)


main()
