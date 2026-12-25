import sys
import heapq


def earliest_minute(k, d, a):
    # pieces are ready at a[i]; a join takes 2..k pieces and d minutes
    heap = sorted(a)
    rest = (len(a) - 1) % (k - 1)
    take = max(2, rest) if rest else k
    while len(heap) > 1:
        group = [heapq.heappop(heap) for _ in range(take)]  # viz: take
        heapq.heappush(heap, group[-1] + d)  # viz: join
        take = min(k, len(heap))
    return heap[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(earliest_minute(data[1], data[2], data[3:]))


main()
