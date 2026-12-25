import sys


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    racks = [0] * m
    at = 2
    for _ in range(q):
        kind = data[at]
        at += 1
        if kind == "1":
            racks[int(data[at]) - 1] += 1
            at += 1
        elif kind == "2":
            for i in range(m):
                racks[i] += 1
        elif kind == "3":
            for i in range(m):
                racks[i] = 0
        elif kind == "4":
            print(racks[int(data[at]) - 1])
            at += 1
        else:
            total = 0
            for x in racks:
                total += x
            print(total)


main()
