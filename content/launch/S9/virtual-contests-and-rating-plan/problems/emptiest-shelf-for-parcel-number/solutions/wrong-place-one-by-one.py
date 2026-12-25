import sys


def main():
    import heapq
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    a, asks = data[2:2 + n], data[2 + n:]
    heap = [(a[i], i + 1) for i in range(n)]
    heapq.heapify(heap)
    wanted = set(asks)
    got = {}
    for number in range(1, max(asks) + 1):
        height, shelf = heapq.heappop(heap)
        if number in wanted:
            got[number] = shelf
        heapq.heappush(heap, (height + 1, shelf))
    print(*[got[t] for t in asks])


main()
