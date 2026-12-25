import sys
import heapq


def fewest_nurses(need, blocks):
    m = len(need)
    starts = [[] for _ in range(m + 2)]
    for l, r in blocks:
        starts[l].append(r)
    leaving = [0] * (m + 2)
    waiting = []
    on = called = 0
    for h in range(1, m + 1):
        for r in starts[h]:
            heapq.heappush(waiting, r)
        on -= leaving[h]
        while waiting and waiting[0] < h:
            heapq.heappop(waiting)
        while on < need[h - 1]:
            if not waiting:
                return -1
            end = heapq.heappop(waiting)
            leaving[end + 1] += 1
            on += 1  # viz: call
            called += 1
    return called


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:2 + m]]
    rest = [int(x) for x in data[2 + m:]]
    print(fewest_nurses(need, list(zip(rest[::2], rest[1::2]))))


main()
