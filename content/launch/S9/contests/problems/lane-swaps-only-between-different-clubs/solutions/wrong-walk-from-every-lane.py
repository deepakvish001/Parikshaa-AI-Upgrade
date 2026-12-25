import sys


def min_swaps(n, b, c):
    done = [False] * n
    cycles = 0
    closed = [0] * (n + 1)
    for start in range(n):
        lane = b[start] - 1
        lowest = start
        while lane != start:
            lowest = min(lowest, lane)
            lane = b[lane] - 1
        if lowest != start:
            continue
        lane = start
        size = 0
        one_club = True
        while not done[lane]:
            done[lane] = True
            size += 1
            if c[lane] != c[start]:
                one_club = False
            lane = b[lane] - 1
        cycles += 1
        if size > 1 and one_club:
            closed[c[start]] += 1  # viz: cycle
    total = sum(closed)
    if total == 0:
        return n - cycles
    if min(c) == max(c):
        return -1
    joins = max(max(closed), (total + 1) // 2)
    return n - cycles + 2 * joins


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(min_swaps(n, data[1 : n + 1], data[n + 1 :]))


main()
