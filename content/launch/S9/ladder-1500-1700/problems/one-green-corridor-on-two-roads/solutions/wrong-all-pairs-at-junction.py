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
    for x in range(1, n + 1):
        for w1, a in adj[x]:
            for w2, b in adj[x]:
                total = head[a] + (w1 if w1 > w2 else w2) + tail[b]
                if total < best:
                    best = total
    return best if best < 10**18 else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * j:5 + 3 * j]) for j in range(m)]
    print(fastest_run(n, roads))


main()
