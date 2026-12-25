import sys


def phone_minutes(visits):
    # visits[i] = (l, r) of token i + 1. Return the minutes for every token.
    n = len(visits)
    moments = sorted({x for v in visits for x in v})
    order = sorted(range(n), key=lambda i: visits[i][0])
    held = [0] * n
    heap = []
    taken = 0
    for now, after in zip(moments, moments[1:]):
        while taken < n and visits[order[taken]][0] <= now:
            heapq.heappush(heap, order[taken])
            taken += 1
        while heap and visits[heap[0]][1] <= now:
            heapq.heappop(heap)
        heap = heapq.nsmallest(2, heap)
        if heap:
            held[heap[0]] += after - now  # viz: hold
    return held


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    print(*phone_minutes(visits))


import heapq

main()
