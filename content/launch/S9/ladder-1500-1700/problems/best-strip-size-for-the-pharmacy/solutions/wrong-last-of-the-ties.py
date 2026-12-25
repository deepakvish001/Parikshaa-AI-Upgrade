import sys


def best_strip(n, h, a):
    top = max(a)
    at_least = [0] * (top + 2)
    for x in a:
        at_least[x] += 1
    for v in range(top, 0, -1):
        at_least[v] += at_least[v + 1]
    best_size, best_cost = 0, -1
    for s in range(1, top + 1):
        strips = sum(at_least[1:top + 1:s])
        cost = strips * (s + h)  # viz: size
        if best_cost < 0 or cost <= best_cost:
            best_size, best_cost = s, cost
    return best_size, best_cost


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*best_strip(d[0], d[1], d[2:]))


main()
