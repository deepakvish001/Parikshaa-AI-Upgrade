import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, c = data[0], data[1], data[2]
    rows = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]

    def fine(skip):
        for leg in range(1, n):
            load = sum(p for i, (f, t, p) in enumerate(rows) if i != skip and f <= leg < t)
            if load > c:
                return False
        return True

    if fine(-1):
        print(0)
        return
    good = [(rows[i][2], i + 1) for i in range(m) if fine(i)]
    print(min(good)[1] if good else -1)


main()
