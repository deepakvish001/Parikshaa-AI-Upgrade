import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) - 1 for x in data[1:n + 1]]
    start, photo = data[n + 1], data[n + 2]
    field = list(start)
    k = 0
    while True:
        if "".join(field) == photo:
            print(k)
            return
        after = [""] * n
        for i in range(n):
            after[p[i]] = field[i]
        field = after
        k += 1
        if "".join(field) == start:
            print(-1)
            return


main()
