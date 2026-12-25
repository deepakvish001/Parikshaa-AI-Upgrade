import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = sorted((data[i + 1], data[i], data[i + 2], data[i + 3]) for i in range(1, 4 * data[0] + 1, 4))
    best = -1
    for mask in range(1 << len(rows)):
        busy = [0, 0]
        bill = 0
        for i, (d, t, x, y) in enumerate(rows):
            side = mask >> i & 1
            busy[side] += t
            if busy[side] > d:
                break
            bill += y if side else x
        else:
            if best < 0 or bill < best:
                best = bill
    print(best)


main()
