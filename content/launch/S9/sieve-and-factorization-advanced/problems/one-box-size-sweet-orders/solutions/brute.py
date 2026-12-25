import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1]
    a = data[2:]
    best = None
    for k in range(1, max(a) + 1):
        boxes = 0
        for v in a:
            boxes += (v + k - 1) // k
        cost = boxes * (c + k)
        if best is None or cost < best[0]:
            best = (cost, k)
    print(best[1], best[0])


main()
