import sys


def main():
    data = sys.stdin.read().split()
    n, t, d = int(data[0]), int(data[1]), int(data[2])
    blocks = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    total, first = 0, -1
    for x in range(1, t - d + 2):
        open_slot = True
        for s, e in blocks:
            if s <= x + d - 1 and e >= x:
                open_slot = False
                break
        if open_slot:
            total += 1
            if first == -1:
                first = x
    print(total, first)


main()
