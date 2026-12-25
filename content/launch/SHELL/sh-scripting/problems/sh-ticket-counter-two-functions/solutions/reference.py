import re
import sys


def main():
    data = sys.stdin.read().split()
    total = 0
    for i in range(1, int(data[0]) + 1):
        no, km = data[2 * i - 1], int(data[2 * i])
        if re.fullmatch(r"[1-9][0-9]{4}", no):
            cost = 30 + 2 * max(km, 50)
            total += cost
            print(i, no, cost)
        else:
            print(i, no, "INVALID")
    print("TOTAL", total)


main()
