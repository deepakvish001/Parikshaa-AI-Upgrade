import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        x, y, k = map(int, data[1 + 3 * i:4 + 3 * i])
        # "r raids are enough" never turns false again, so bisect on r
        low, high = 0, 2 * (x + y) + 2
        while low < high:
            r = (low + high) // 2
            if ((r + 1) // 2) * k >= x and (r // 2) * k >= y:
                high = r
            else:
                low = r + 1
        print(low)


main()
