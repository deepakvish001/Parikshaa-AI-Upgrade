import sys
import heapq


def earliest_minute(k, d, a):
    # pieces are ready at a[i]; a join takes 2..k pieces and d minutes
    heap = sorted(a)
    rest = (len(a) - 1) % (k - 1)
    take = rest + 1 if rest else k
    while len(heap) > 1:
        group = heap[:take]
        heap = heap[take:]
        heap.append(group[-1] + d)
        heap.sort()
        take = k
    return heap[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(earliest_minute(data[1], data[2], data[3:]))


main()
