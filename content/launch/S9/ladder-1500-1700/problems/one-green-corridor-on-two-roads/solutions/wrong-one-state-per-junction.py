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
    far = 10**18
    done = set()
    heap = [(0, 0, 1, 0)]
    answer = far
    while heap:
        d, state, x, first = heapq.heappop(heap)
        if (state, x) in done:
            continue
        done.add((state, x))
        if x == n and state != 1:
            answer = min(answer, d)
        for w, y in adj[x]:
            if state == 0:
                heapq.heappush(heap, (d + w, 0, y, 0))
                heapq.heappush(heap, (d + w, 1, y, w))
            elif state == 1:
                heapq.heappush(heap, (d + max(0, w - first), 2, y, 0))
            else:
                heapq.heappush(heap, (d + w, 2, y, 0))
    return answer if answer < far else -1
    head = search(adj, 1)
    tail = search(adj, n)
    best = head[n]
    for x in range(1, n + 1):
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
