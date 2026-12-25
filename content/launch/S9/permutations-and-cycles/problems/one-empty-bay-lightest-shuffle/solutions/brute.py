import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:n + 1])
    w = [int(x) for x in data[n + 1:]]
    weight = {start[i]: w[i] for i in range(n)}
    goal = tuple(i + 1 if (i + 1) in weight else 0 for i in range(n))
    best = {start: 0}
    heap = [(0, start)]
    while heap:
        d, s = heapq.heappop(heap)
        if s == goal:
            print(d)
            return
        if d > best[s]:
            continue
        gap = s.index(0)
        for i in range(n):
            if i != gap:
                t = list(s)
                t[gap], t[i] = t[i], 0
                t = tuple(t)
                nd = d + weight[s[i]]
                if nd < best.get(t, nd + 1):
                    best[t] = nd
                    heapq.heappush(heap, (nd, t))


main()
