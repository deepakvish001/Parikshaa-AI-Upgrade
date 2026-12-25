import sys


def best_box(n, c, a):
    # a[0..n-1] are the orders. Return (box size, total cost).
    top = max(a)
    exact = [0] * (top + 1)
    for v in a:
        exact[v] += 1
    above = [0] * top
    running = 0
    for x in range(top - 1, -1, -1):
        running += exact[x + 1]
        above[x] = running
    best, pick = None, 0
    for k in sorted(set(a))[:400]:
        boxes = sum(above[::k])
        cost = boxes * (c + k)  # viz: cost
        if best is None or cost < best:  # viz: keep
            best, pick = cost, k
    return pick, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_box(data[0], data[1], data[2:]))


main()
