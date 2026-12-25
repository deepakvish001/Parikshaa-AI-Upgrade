import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    A, B, x1, y1, x2, y2, t = data
    mod = 1000000007
    above = None
    for x in range(A + 1):
        row = []
        for y in range(B + 1):
            here = {}
            if x == 0 and y == 0:
                here[0] = 1
            sources = []
            if x > 0:
                sources.append(above[y])
            if y > 0:
                sources.append(row[y - 1])
            add = 1 if x1 <= x <= x2 and y1 <= y <= y2 else 0
            for source in sources:
                for count, ways in source.items():
                    here[count + add] = (here.get(count + add, 0) + ways) % mod
            row.append(here)
        above = row
    print(above[B].get(t, 0))


main()
