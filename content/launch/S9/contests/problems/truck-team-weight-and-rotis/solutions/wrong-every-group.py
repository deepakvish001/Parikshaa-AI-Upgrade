import sys


def main():
    data = sys.stdin.read().split()
    n, W, R = int(data[0]), int(data[1]), int(data[2])
    rows = [tuple(int(x) for x in data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    best = 0
    for mask in range(1 << n):
        w = r = s = 0
        for i in range(n):
            if mask >> i & 1:
                w += rows[i][0]
                r += rows[i][1]
                s += rows[i][2]
        if w <= W and r <= R and s > best:
            best = s
    print(best)


main()
