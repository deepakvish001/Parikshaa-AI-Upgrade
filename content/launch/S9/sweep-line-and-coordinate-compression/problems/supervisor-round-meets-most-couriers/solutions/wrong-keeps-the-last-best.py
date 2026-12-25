import sys


def best_round(couriers, d):
    # couriers is a list of (l, r). Return (couriers met, starting minute).
    events = []
    for l, r in couriers:
        events.append((max(0, l - d + 1), 1))
        events.append((r, -1))
    events.sort()
    best = start = inside = 0
    for minute, change in events:
        inside += change  # viz: move
        if inside >= best:
            best, start = inside, minute
    return best, start


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    couriers = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    print(*best_round(couriers, d))


main()
