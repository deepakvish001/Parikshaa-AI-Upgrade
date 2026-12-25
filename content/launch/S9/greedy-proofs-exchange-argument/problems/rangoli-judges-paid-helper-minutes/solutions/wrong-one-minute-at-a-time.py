import sys
import heapq


def least_cost(t, d, c, h):
    # rangoli i: minutes t[i], judge at d[i], c[i] per bought minute, at most h[i]
    order = sorted(range(len(t)), key=d.__getitem__)
    heap = []
    now, cost = 0, 0
    for k in range(len(order)):
        i = order[k]
        now += t[i]
        heapq.heappush(heap, (c[i], h[i]))  # viz: add
        while now > d[i]:
            if not heap:
                return -1
            price, left = heapq.heappop(heap)
            cut = min(1, left, now - d[i])
            now, cost = now - cut, cost + cut * price  # viz: buy
            if left > cut:
                heapq.heappush(heap, (price, left - cut))
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_cost(data[1::4], data[2::4], data[3::4], data[4::4]))


main()
