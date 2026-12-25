import sys


def main():
    data = sys.stdin.read().split()
    n, W, R = int(data[0]), int(data[1]), int(data[2])
    rows = [tuple(int(x) for x in data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    best = 0
    for w, r, s in sorted(rows, key=lambda g: -g[2] / (g[0] / W + g[1] / R)):
        if w <= W and r <= R:
            W -= w
            R -= r
            best += s
    print(best)


main()
