import sys
import heapq


def smallest_order(n, a):
    # a[i] is the code of athlete i from the front. Return the codes of the smallest line.
    last = [-1] * 20
    waiting = [0] * n
    later = [[] for _ in range(n)]
    for i in range(n):
        mask, bit = a[i], 0
        while mask:
            if mask & 1:
                j = last[bit]
                if j >= 0:
                    later[j].append(i)
                    waiting[i] += 1
                last[bit] = i
                break
            mask >>= 1
            bit += 1
    ready = [(a[i], i) for i in range(n) if waiting[i] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        code, i = heapq.heappop(ready)
        order.append(code)  # viz: call
        for k in later[i]:
            waiting[k] -= 1
            if waiting[k] == 0:
                heapq.heappush(ready, (a[k], k))
    return order


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(*smallest_order(n, a))


main()
