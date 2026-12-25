import sys
import heapq


def nearest_partner(n, roads, bank):
    # roads holds (u, v, w); bank holds k crossings. Return the k nearest-partner times.
    adj = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    banks = set(bank)
    out = []
    for start in bank:
        seen = {start: 0}
        heap = [(0, start)]
        found = -1
        while heap:
            d, x = heapq.heappop(heap)
            if d > seen[x]:
                continue
            if x != start and x in banks:
                found = d
                break
            for y, w in adj[x]:
                if y not in seen or d + w < seen[y]:
                    seen[y] = d + w
                    heapq.heappush(heap, (d + w, y))
        out.append(found)
    return out
    dist = [10**18] * (n + 1)
    owner = [-1] * (n + 1)
    heap = []
    for i, b in enumerate(bank):
        dist[b] = 0
        owner[b] = i
        heap.append((0, b))
    heapq.heapify(heap)
    while heap:
        d, x = heapq.heappop(heap)
        if d > dist[x]:
            continue
        for y, w in adj[x]:
            if d + w < dist[y]:
                dist[y] = d + w
                owner[y] = owner[x]
                heapq.heappush(heap, (d + w, y))
    best = [-1] * len(bank)
    for u, v, w in roads:
        a, b = owner[u], owner[v]
        if a != b:  # viz: road
            total = dist[u] + w + dist[v]
            for side in (a, b):
                if best[side] < 0 or total < best[side]:
                    best[side] = total
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[3 + 3 * j:6 + 3 * j]) for j in range(m)]
    print(*nearest_partner(n, roads, data[3 + 3 * m:]))


main()
