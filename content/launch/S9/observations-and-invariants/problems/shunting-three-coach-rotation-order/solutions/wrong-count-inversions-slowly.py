import sys


def smallest_order(coach):
    # coach[i] is the number on the i-th coach from the front. Return the smallest order as a list.
    n = len(coach)
    if n < 3:
        return coach[:]
    order = sorted(coach)
    place = {v: i for i, v in enumerate(order)}
    if len(place) < n:
        return order
    odd = 0
    for i in range(n):
        for j in range(i + 1, n):
            if coach[i] > coach[j]:
                odd ^= 1
    if odd:
        order[n - 2], order[n - 1] = order[n - 1], order[n - 2]
    return order


def main():
    data = sys.stdin.read().split()
    print(*smallest_order([int(x) for x in data[1:]]))


main()
