import sys


def smallest_order(coach):
    # coach[i] is the number on the i-th coach from the front. Return the smallest order as a list.
    n = len(coach)
    if n < 3:
        return coach[:]
    order = sorted(coach)
    place = {v: i for i, v in enumerate(order)}
    if len(place) < n:
        inv = 0
        cur = coach[:]
        for i in range(n):
            j = i + cur[i:].index(order[i])
            if j != i:
                cur[i], cur[j] = cur[j], cur[i]
                inv += 1
        if inv % 2 == 1:
            order[n - 2], order[n - 1] = order[n - 1], order[n - 2]
        return order
    seen = [False] * n
    cycles = 0
    for start in range(n):
        if not seen[start]:
            cycles += 1
            at = start
            while not seen[at]:
                seen[at] = True  # viz: walk
                at = place[coach[at]]
    if (n - cycles) % 2 == 1:
        order[n - 2], order[n - 1] = order[n - 1], order[n - 2]
    return order


def main():
    data = sys.stdin.read().split()
    print(*smallest_order([int(x) for x in data[1:]]))


main()
