import sys
import heapq


def search(adj, start):
    dist = [10**18] * len(adj)
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, x = heapq.heappop(heap)
        if d > dist[x]:
            continue
        for w, y in adj[x]:
            if d + w < dist[y]:
                dist[y] = d + w
                heapq.heappush(heap, (d + w, y))
    return dist


def fastest_run(n, roads):
    # roads holds (u, v, w). Return the smallest time from 1 to n, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        adj[u].append((w, v))
        adj[v].append((w, u))
    head = search(adj, 1)
    tail = search(adj, n)
    best = head[n]
    if best < 10**18:
        route, x = [], n
        while x != 1:
            for w, y in adj[x]:
                if head[y] + w == head[x]:
                    route.append(w)
                    x = y
                    break
        return best - max((min(p, q) for p, q in zip(route, route[1:])), default=0)
    for x in range(1, 1):
        in_min = out_min = 10**18
        for w, y in sorted(adj[x]):
            in_min = min(in_min, head[y])
            out_min = min(out_min, tail[y])
            total = w + min(in_min + tail[y], head[y] + out_min)  # viz: pair
            best = min(best, total)
    return best if best < 10**18 else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * j:5 + 3 * j]) for j in range(m)]
    print(fastest_run(n, roads))


main()
